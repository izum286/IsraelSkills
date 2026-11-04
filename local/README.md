# local/

Ilya's own additions. This folder is NOT an upstream mirror: `scripts/sync-upstreams.mjs` only rsyncs the folders named in `sources.lock.json`, so nothing here is touched by a sync.

- `bundles/israeli-banking-il/`: private bundle (bundle.json, README, README_HE) grouping the skills that describe the Israeli retail banking system.
- `skills/israeli-banking-system/`: the orientation skill the bundle starts with. Written here, not mirrored from skills-il.

To rebuild the Claude Desktop zips for the bundle: `python3 local/scripts/build-banking-zips.py` (writes to `~/Claude/banking-il/`).
