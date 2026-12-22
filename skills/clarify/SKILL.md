---
name: clarify
description: Stress-test a request through an iterative interview until user and agent share an understanding, then capture it in an idea's artifact when an idea inbox records artifacts, or in a plan PR.
---

# Clarify

Build mutual understanding of the intended outcome, its boundaries, and why the chosen approach fits.
Capture that understanding in a plan an implementer can use without this conversation. Run in the invoking session.

**Two paths.** With an idea inbox that records artifacts, the plan is the idea's artifact: follow
[the idea artifact contract](references/idea-artifact.md), write no plan file and open no PR. Without one,
the plan is a file in a plan PR: follow [the plan contract](references/plan-file.md). Sections below
that name the plan file, the validator or the PR belong to the plan PR path.

## Reach shared understanding

Resolve discoverable facts by reading the repository: its instructions, code and configuration.
Ask the user only for intent, preferences and decisions, through the harness's question tool when
available, each with concrete options and one recommended. An unanswered question stays open.
Read the understanding back and get explicit confirmation before treating it as agreed.

## Publish the proposal

**With an idea inbox that records artifacts.** The inbox holds each idea, shows its artifact and records the
user's Confirm of one version. Its README gives the exact syntax of its commands. When the request
is an idea the inbox already holds, record the next version of its artifact; when it is new, file the
idea first. Start the artifact from [the template](assets/idea-artifact.html), check it and record each
version with the inbox, which hosts it, as [the idea artifact contract](references/idea-artifact.md) sets out. Draft without a branch, commit, plan file or PR. Report the artifact's address in the inbox and the
unresolved choices. A small change that one session finishes in one pull request needs no artifact:
build it in the session.

**Without one.** Use [the plan contract](references/plan-file.md) for location, metadata, content guidance, and readiness.
Check the plan metadata before each publish:

```bash
node <clarify-skill>/scripts/validate-plan.mjs <plan-file>
```

Commit and publish a draft plan PR. Preserve one plan
identity and PR through revisions. In the PR body, explain the intended outcome and why it matters.
While the plan is drafted, link the plan on the PR branch, without a commit SHA, so a
revision push needs no PR edit. The full commit SHA enters the PR at confirmation. Read the remote PR
back and verify its plan link. Report its URL and unresolved choices.

Either way, highlight decisions needing review and unresolved choices, and link critique findings
when available. Keep detailed design in the plan.
`critique` can review this proposal independently. Clarify itself launches no critic.

## Draw a design choice

On the plan PR path, draw each open question that changes a screen as a prototype that
shows its options, publish it as a private page, and link it from the question and the PR body. The plan file
is the only file the PR commits: the prototype lives at its page.

## Put the questions in the plan

On the plan PR path, write each open question in the plan file, so builders and the validator read
one source. [The plan contract](references/plan-file.md) defines the format. On the idea artifact path,
the `questions` section and the artifact's picks hold them.

- Give each question at least two options and mark exactly one `(recommended)`, so the user picks
  from concrete candidates and an agent can apply the pick.
- Keep each option's label short, such as `- Per day chart only`. The reason and detail go in the
  plan's principles or increments.
- Mark a question `Changes the design.` when its options differ on something the user judges by
  sight, and link its prototype. A question the user settles by reading, such as an order or a
  boundary, needs no prototype.

## Revise a draft

Take a revision in one round: apply every answer the user gave to the plan, move each answered
question into the principles or increments, redraw any prototype the answers change, and publish
once.

- On an idea's artifact, read the artifact, its picks and its comments from the inbox, apply each, and
  record the next version, as [the idea artifact contract](references/idea-artifact.md) sets out.
- On a plan PR, edit the PR branch, run the validator, commit and push.

Keep each revision small, with a message that names what changed, such as
`split increment 2 by screen`. The inbox and the PR history show that message.

## Confirm a revision

Only explicit user confirmation authorizes implementation. Merge alone is not confirmation.
Resolve any remaining consequential choice before recording confirmation.

- On an idea's artifact, the inbox records confirmation of the version it showed: the user confirms
  there. The build reads the confirmed artifact and commits no plan.
- On a plan PR, update the plan's status and confirmation date, commit and push, and record the
  resulting full commit SHA in the PR: link the plan at that SHA. Mark the plan PR
  ready for review.

Use the confirmed revision for decomposition and implementation.

A material change after confirmation needs renewed confirmation. Preserve the old authorized
revision for existing work; do not silently change its scope. Human decisions control merges.
