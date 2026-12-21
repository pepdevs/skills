# Skills

Agent skills for planning, plan review, reviews of a repository, tickets and UI. Each directory
under `skills/` is an installable skill with its own resources.

A change starts in `clarify`, which interviews for a plan and publishes it as an idea's artifact in an
idea inbox that records artifacts, or as a pull request. `critique` reviews that plan in the same place before you confirm it. The build then follows `ui`
for each screen.

`ui` has the agent draw each screen as a static page with a switch per open choice, so you pick the
look by eye before the build. Its scaffold is
[skills/ui/assets/prototype.html](skills/ui/assets/prototype.html):

<img src="skills/ui/assets/prototype.png" alt="A phone-width orders screen under switches for layout, ground, primary colour, density, radius, device and theme" width="320">

## Install

The [Skills CLI](https://github.com/vercel-labs/skills) discovers and installs selected skills.
Version `1.7.2` is the verified installer and requires Node.js 22.20 or newer.
For example, install `clarify` for Claude Code:

```bash
npx --yes skills@1.7.2 add pepdevs/skills --skill clarify --agent claude-code --global --copy --yes
```

For Codex, pass `--agent codex`.

Omit `--global` for an installation scoped to the current project. `--copy` keeps installed
resources together. Other agent targets need their native discovery paths checked: the installer
uses `.agents/skills` for several clients, while Pi 0.87.1 discovers global skills under
`~/.pi/agent/skills`. Configure that client to discover the installed directory, or copy selected
skill directories into its native location. An installer success alone does not prove discovery.
From a local checkout, inspect discovery before installing:

```bash
npx --yes skills@1.7.2 add ./ --list
```

For reproducible installation, replace the source with a full commit URL:
`https://github.com/pepdevs/skills/tree/<full-commit-sha>/skills/clarify`.
The installer fetches that revision; updating the revision is a separate decision.

## Choose skills and companions

| Skill | Purpose |
| --- | --- |
| `clarify` | Interview for a plan and publish its draft and explicit confirmation |
| `critique` | Review a plan and publish evidence-supported corrections |
| `design-review` | Prototype a repository's screens from captures and public design pages, and propose a critique and a research change |
| `engineering-review` | Measure a repository's gates, structure, package currency and open ideas, and propose the largest problems |
| `judge` | Settle a disagreement over an approach with a blind pick by a fresh agent |
| `map-review` | Challenge one slice of a map of claims against current public evidence, and propose each change with its sources |
| `operations-review` | Read a running host's schedules, backups, capacity and app health read-only, and record a status of what broke |
| `process-review` | Label the operator's prompts, find the rules they repeat and propose each one in the file every agent reads |
| `product-review` | Read what a repository does and what its operator asks for, and propose briefs for the gaps |
| `security-review` | Review one security area of a repository per run, judge each finding by the trust boundary it crosses, and propose the confirmed ones without a replayable reproduction |
| `ticket-authoring` | Write tracker-independent tickets, criteria, and comments |
| `ui` | Pick a web app's look by eye on a prototype, then build the screen to match it |
| `variants` | Plan design variants on an axis grid so each one differs in encoding, content, type, density and margins |

Each skill's `skill-dependencies.json` names its companions. Install them recursively alongside
the selected skill. The Skills CLI installs only the skills you select; it does not resolve this
metadata automatically. Deployment tools can read the same metadata from installed skills.

A companion maintained elsewhere, such as `security-audit` for `security-review`, installs from
the upstream source that [external-dependencies.json](external-dependencies.json) names.

For example, `clarify` uses `ui`, and `ui` uses `variants`.

## Commands and integrations

[external-dependencies.json](external-dependencies.json) names command sources and the skills
that use them. Publication needs Git and authenticated [GitHub CLI](https://cli.github.com/).
The `delegate` skill, which runs these skills with another model through `wf`, lives in
[pepdevs/workflow](https://github.com/pepdevs/workflow).

Skill helpers and the repository check use Node.js 22 or newer.
Ticket publication uses the active tracker integration; browser verification uses an available
browser harness.
These integrations and their authentication belong to the consumer's environment.

## Check

```sh
node scripts/check.mjs
git config core.hooksPath .githooks
```

`scripts/check.mjs` is one offline check of skill names, descriptions, front matter that parses as the
YAML installers read, companion declarations, portable local resource links, that a lead skill names no
listed host, provider, service or tool (a lead reads its commands through the map of the repository
it runs on), and that no skill file names a home path or a repository of this repository's GitHub owner.
CI runs it on pull requests and pushes to `main`.

`git config core.hooksPath .githooks` turns on `.githooks/pre-push`, which runs the git rules,
`baseline check` and `scripts/check.mjs`. Baseline runs from the machine install at the version
`.baseline-version` names, so CI runs only `scripts/check.mjs`. This repository publishes installable
skills and their resources; machine deployment and migration tooling stay outside its published tree.

[AGENTS.md](AGENTS.md) defines editing rules. `LICENSE` and `NOTICE.md` record licensing and
attribution.

## License

Authored material uses the [MIT license](LICENSE). Adapted skills retain upstream copyright
notices inside their own directories. [NOTICE.md](NOTICE.md) records their sources and licenses.
