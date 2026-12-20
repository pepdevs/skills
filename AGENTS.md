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

<!-- baseline:structure v3. Synced from pepdevs/baseline: edit the block there, then run baseline sync. -->
## Structure

`structure.toml` holds the zones, confined names, roots and exemptions. `baseline structure` checks them, and `baseline check` runs it.

- Import a zone's files from outside it only through its entry files (`[[zone]]`).
- Write a confined name only in the files its `[[confine]] only` allows; its `reason` says why.
- Delete dead code: imports from the roots in `[dead] entries` reach every source file, and another file imports every name a file other than a root exports.
- Keep the type checker on: each config in `[types] configs` sets `strict` and `noUncheckedIndexedAccess`, and source carries no `@ts-ignore`, `@ts-nocheck` or explicit `any`.
- Point every relative markdown link at a path that exists (`[links]`).
- Write no comments in TypeScript, JavaScript, Python or shell files, doc comments and docstrings included: put what a comment says in a name or the README, or delete it. A shebang and a comment that instructs a tool, such as `eslint-disable`, `@ts-expect-error`, `noqa`, `shellcheck` or a licence header, pass. This check always runs; `[comments] allow` adds patterns to what passes.
- List a file that cannot comply yet as an `[[exemption]]` with the `rule` it breaks, a reason and a removal date. An expired exemption fails `baseline check`.
<!-- /baseline:structure -->

<!-- baseline:git v1. Synced from pepdevs/baseline: edit the block there, then run baseline sync. -->
## Git

The pre-push hook runs `baseline gate --hook`, which refuses a push that breaks these rules and names the branch or commit. `[git]` in `gates.toml` changes the defaults.

- Branch as `<type>/<short-description>`, where `<type>` is a Conventional Commits type and the description uses lowercase letters, digits, dots, dashes and underscores. Branches Claude Code, Codex, Dependabot and Renovate name also pass. The hook checks a name when the push creates the branch.
- Write every commit subject as a Conventional Commit, `<type>(<scope>)!: <description>`, with the scope and `!` optional. Merge commits and commits already on the remote are not checked.
- Never push to `main`. Open one pull request per branch and squash-merge it, through `baseline merge <pr>` where the repository has `gates.toml`; the pull request title becomes the commit subject on `main`, so it is a Conventional Commit too.
<!-- /baseline:git -->

<!-- baseline:local-checks v3. Synced from pepdevs/baseline: edit the block there, then run baseline sync. -->
## Local checks

- Run `baseline` from the machine install. `.baseline-version` at the repository root names the version, such as `v0.7.0`, and the `baseline` launcher on `PATH` runs it; `baseline install` installs a version the machine lacks. Keep baseline out of `package.json`.
- Run `baseline check` and the repository's check from the tracked `.githooks/pre-push` hook. `npm run setup` sets `core.hooksPath` to `.githooks`; a fresh worktree installs its dependencies before its first push.
- With `gates.toml`, the hook runs `baseline gate --hook`: a pushed commit that already holds a receipt for the hook's tier passes at once, so a push after a passed tier runs nothing again.
- Call `baseline` only from the hook, gates and a shell on a machine that installed it, never from a script CI or an image build runs. Baseline is private and those hosts have no install, so they run the repository's code checks alone.
- When an edit hook reports a problem in the file just written, fix it before the next edit.
- Run checks and gates in the foreground and read their last line. They block until they pass or fail, so a background run polled with `sleep` only adds waiting.
- Fix a failing check and push again through the hook. `--no-verify` or `core.hooksPath=/dev/null` hides the failure.
- Run tests and checks in GitHub Actions only on `workflow_dispatch`: Actions minutes are billed for private repositories, and the hook already gates each push.
<!-- /baseline:local-checks -->
