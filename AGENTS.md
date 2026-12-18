# Agent rules

1. Keep each skill's resources and local links inside its directory, because installers copy skills independently. `node scripts/check.mjs` checks this. Revisit when installers resolve shared resources.
2. Declare companions in each skill's `skill-dependencies.json`, because deployment reads installed metadata. Declare external sources in `external-dependencies.json`. Revisit when installers resolve companions themselves.
3. Keep artifact structure in its owning skill, so each rule has one owner. Revisit when two artifacts need the same structure.
4. Keep applicable upstream notices inside adapted skill directories, because selected installation must preserve attribution. Revisit when an adaptation becomes an external dependency.
5. Keep publication thin: skills, required resources, consumer documentation, and one structural check. Migration and deployment tooling have separate owners. Revisit when a public consumer needs another repository tool.
6. Keep plan confirmation and merges with the user unless explicitly authorized, because publication does not establish consent. Revisit when the user delegates that authority.
7. Keep a lead skill (`*-review`) to intent and name no host, provider, service or tool, because a public skill would publish how one system runs and every toolchain change would edit it; the repository's map, or its runbook where it has no map, holds the commands. `node scripts/check.mjs` refuses a listed word. Revisit when no repository a lead runs on keeps a runbook.
8. Let each skill own its artifact and publication, and `delegate` in pepdevs/workflow own fresh-session routing, so direct and delegated runs behave alike. Revisit when wf gains finer permission modes.
9. Name a slot in a skill, such as a repository's runbook or the home map in `data/homes.json`, and keep the environment's paths and repositories in its documents and `external-dependencies.json`, so a skill installs on another system unchanged. `node scripts/check.mjs` refuses a home path or a repository of this repository's GitHub owner in a skill file. Revisit when a skill needs a fact no document can hold.
