#!/usr/bin/env python3
"""Build Claude Desktop upload zips for every skill in local/bundles/israeli-banking-il/bundle.json.
Layout matches a manual skill upload: <slug>/SKILL.md, SKILL_HE.md, references/, scripts/ (no evidence or optimisation logs)."""
import json, os, zipfile
repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
bundle = json.load(open(os.path.join(repo, 'local', 'bundles', 'israeli-banking-il', 'bundle.json'), encoding='utf-8'))
out_dir = os.path.expanduser('~/Claude/banking-il')
os.makedirs(out_dir, exist_ok=True)
keep_files = {'SKILL.md', 'SKILL_HE.md'}
keep_dirs = {'references', 'scripts'}
for skill in bundle['skills']:
    slug, path = skill['slug'], skill['path']
    if path.startswith('local/'):
        src = os.path.join(repo, path)
    else:
        category = skill['repo'].split('/')[1]
        src = os.path.join(repo, category, path)
    zip_path = os.path.join(out_dir, slug + '.zip')
    with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as archive:
        for root, dirs, files in os.walk(src):
            rel = os.path.relpath(root, src)
            if rel != '.' and rel.split(os.sep)[0] not in keep_dirs:
                continue
            for file_name in files:
                if rel == '.' and file_name not in keep_files:
                    continue
                full = os.path.join(root, file_name)
                archive.write(full, os.path.join(slug, os.path.relpath(full, src)))
    print(f'{slug}.zip  {os.path.getsize(zip_path)} bytes')
