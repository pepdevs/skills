---
name: clarify
description: Stress-test a request through an iterative interview until user and agent share an understanding, then capture it in an idea's artifact when an idea inbox records artifacts, or in a plan PR.
---

# Clarify

Build mutual understanding of the intended outcome, its boundaries, and why the chosen approach fits.
Capture that understanding in a plan an implementer can use without this conversation. Run in the invoking session.
Apply `writing-style` to every written artifact, including the plan, idea artifact, prototype, PR, and comments.

**Two paths.** With an idea inbox that records artifacts, the plan is the idea's artifact: follow
[the idea artifact contract](references/idea-artifact.md), write no plan file and open no PR. Without one,
the plan is a file in a plan PR: follow [the plan contract](references/plan-file.md). Sections below
that name the plan file, the validator or the PR belong to the plan PR path.

## Reach shared understanding

Read applicable repository instructions, code, configuration, and project knowledge. Resolve discoverable facts through inspection or bounded exploration.
Ask the user for intent, preferences, and decisions that evidence cannot settle.

Map the request as a **design tree**: each decision branches into the decisions that depend on it.
Start with the intended outcome, who needs it, and what success means. Explore scope, constraints, behavior, and trade-offs as answers expose them.
Keep settled decisions, open questions, and proposed assumptions distinct. Leave routine implementation choices to the implementer within the agreed boundaries.

Work the tree in rounds. The **frontier** contains questions whose prerequisites are already settled.

1. Ground each round in the facts found and the consequences of each choice.
2. Ask the ready questions through the harness's question tool when available, batching within its limits. Otherwise ask them conversationally.
   Offer concrete candidates where useful, recommend one, and explain what each commits the user to.
   Leave room for the user to correct the framing or supply another answer.
3. Wait for answers before asking questions that depend on them. Continue independent investigation while answers or evidence are pending.
4. Recompute the frontier after each round. Follow the implications of each answer and reopen decisions when new evidence contradicts their premises.

Probe vague answers with concrete examples, boundary cases, and observable behavior. Challenge contradictions and test whether the proposed solution serves the underlying goal.
Make consequential assumptions explicit and put unresolved trade-offs to the user. An unanswered question remains open; a recommendation is not agreement.
Depth follows uncertainty and consequence. Continue until the decisions needed to define the plan are settled or explicitly deferred with their effects understood.

Read back the resulting understanding: the outcome, scope, chosen behavior, important trade-offs, and any remaining boundaries. Show it in the idea's artifact, or in the plan PR with its prototypes.
Invite corrections and obtain explicit confirmation that this captures the user's intent. A coherent document alone does not establish mutual understanding.
Drafts can support the interview, but unresolved choices remain visible. Implementation authorization follows the revision confirmation below.
One explicit approval can confirm both understanding and the plan revision when it covers the current proposal.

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

Use the `git` skill to commit and publish a draft plan PR. Preserve one plan
identity and PR through revisions. In the PR body, explain the intended outcome and why it matters.
While the plan is drafted, link the plan on the PR branch, without a commit SHA, so a
revision push needs no PR edit. The full commit SHA enters the PR at confirmation. Read the remote PR
back and verify its plan link. Report its URL and unresolved choices.

Either way, highlight decisions needing review and unresolved choices, and link critique findings
when available. Apply `writing-style` and keep detailed design in the plan.
`critique` can review this proposal independently. Clarify itself launches no critic.

## Draw a design choice

On the plan PR path, draw each open question that changes a screen as a prototype with the `ui`
skill, publish it as a private page, and link it from the question and the PR body. The plan file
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
