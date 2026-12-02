# System

`skills/` contains independently installable skills. Each directory owns its instructions,
resources, companion metadata, and applicable license notices. The installer copies that directory.

`external-dependencies.json` identifies separately maintained skills and required commands.
`scripts/check.mjs` checks skill identity, that each front matter parses as the YAML installers read,
companion availability, portable resource links, and that a lead skill names no word from its list of
generic hosts, providers, services and tools, and that no skill file names a home path or a repository of
this repository's GitHub owner.
`.github/workflows/check.yml` runs that check for pull requests and pushes to main, and
`.githooks/pre-push` runs it before every push.
`.github/dependabot.yml` asks for monthly updates of the actions that workflow pins.

`README.md` explains installation. `AGENTS.md` owns editing rules. `LICENSE` and `NOTICE.md`
record licensing and attribution. `.gitignore` excludes generated local files.

Keep a new skill's resources inside its directory. Add its companions to its own
`skill-dependencies.json`. Deployment configuration belongs to the consumer's setup.
