# IsraelSkills

Private combined snapshot of public `skills-il/*` repositories, excluding `skills-il/.github`.

Each upstream repository is mirrored into a root-level folder with the same name. The current upstream commit for every source is tracked in `sources.lock.json`.

## Sync

Sync is triggered by a Cloudflare Worker in `izum286/il_skills_sync`.

- The Worker polls upstream repositories every 3 hours.
- If there are no upstream changes, it exits silently.
- If changes are found, it sends a `repository_dispatch` event to this repository.
- `.github/workflows/sync-upstreams.yml` updates the changed folders, commits the new snapshot, pushes to `main`, and sends a Telegram message only after a real sync or failure.

Manual sync:

```bash
gh workflow run sync-upstreams.yml --repo izum286/IsraelSkills -f source=all
```

Sync one source:

```bash
gh workflow run sync-upstreams.yml --repo izum286/IsraelSkills -f source=accounting
```
