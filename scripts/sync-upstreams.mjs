import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const lockPath = 'sources.lock.json';
const lock = JSON.parse(readFileSync(lockPath, 'utf8'));
const eventName = process.env.GITHUB_EVENT_NAME || '';
const manualSource = (process.env.MANUAL_SOURCE || '').trim();
const outputPath = process.env.GITHUB_OUTPUT;

function run(command, args, options = {}) {
  const output = execFileSync(command, args, { stdio: 'pipe', encoding: 'utf8', ...options });
  return typeof output === 'string' ? output.trim() : '';
}

function parseDispatchTargets() {
  if (!process.env.GITHUB_EVENT_PATH || !existsSync(process.env.GITHUB_EVENT_PATH)) {
    return [];
  }

  const event = JSON.parse(readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'));
  const rawSources = event.client_payload?.changed_sources || event.client_payload?.sources || [];
  if (!Array.isArray(rawSources)) {
    return [];
  }

  return rawSources
    .map((item) => (typeof item === 'string' ? item : item?.name || item?.repo))
    .filter(Boolean);
}

function requestedSources() {
  if (manualSource && manualSource !== 'all') {
    return [manualSource];
  }

  if (eventName === 'repository_dispatch') {
    return parseDispatchTargets();
  }

  return lock.sources.map((source) => source.name);
}

function appendOutput(values) {
  if (!outputPath) {
    return;
  }

  const lines = Object.entries(values).map(([key, value]) => `${key}=${value}`);
  writeFileSync(outputPath, `${lines.join('\n')}\n`, { flag: 'a' });
}

const requested = new Set(requestedSources());
const sources = lock.sources.filter((source) => requested.has(source.name));

if (sources.length === 0) {
  console.log('No matching sources requested.');
  appendOutput({ changed: 'false', names: '' });
  process.exit(0);
}

const tempRoot = mkdtempSync(path.join(tmpdir(), 'israel-skills-sync-'));
const changed = [];
const syncedAt = new Date().toISOString();

try {
  for (const source of sources) {
    const checkoutPath = path.join(tempRoot, source.name);
    console.log(`Checking ${source.name} (${source.branch})`);
    run('git', ['clone', '--quiet', '--depth', '1', '--branch', source.branch, source.url, checkoutPath]);

    const sha = run('git', ['-C', checkoutPath, 'rev-parse', 'HEAD']);
    if (sha === source.lastSyncedSha && existsSync(source.name)) {
      console.log(`${source.name} is already up to date.`);
      continue;
    }

    run('mkdir', ['-p', source.name]);
    run('rsync', ['-a', '--delete', '--exclude', '.git', `${checkoutPath}/`, `${source.name}/`], {
      stdio: 'inherit',
    });

    source.lastSyncedSha = sha;
    source.lastSyncedAt = syncedAt;
    changed.push(source.name);
  }
} finally {
  rmSync(tempRoot, { recursive: true, force: true });
}

if (changed.length > 0) {
  lock.generatedAt = syncedAt;
  writeFileSync(lockPath, `${JSON.stringify(lock, null, 2)}\n`);
}

appendOutput({
  changed: changed.length > 0 ? 'true' : 'false',
  names: changed.join(','),
});

console.log(changed.length > 0 ? `Updated: ${changed.join(', ')}` : 'No changes after sync check.');
