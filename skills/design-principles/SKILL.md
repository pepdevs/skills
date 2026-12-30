---
name: design-principles
description: 'Design principles: decide how many actions a screen shows, what sits next to what, what stands out and where controls go, using choice overload, the law of proximity, the Von Restorff effect and Fitts''s law. Use when designing or building a screen, or when a layout works but feels crowded, confusing or hard to use.'
---

# Design principles

Arrange an interface around how people decide, see and point. Each principle gives the reason, the
rule and what to look for on the screen.

This skill is the companion of `unslop-ui`. Use this one to decide the arrangement while designing
or building. Use `unslop-ui` afterwards to remove what an AI added on autopilot.

When the user asks only for a review, stop after listing the problems and change nothing.

## Limits

- **Keep every feature.** Fewer visible options means moving the rest, not deleting it. Remove an
  action only when the user agrees.
- **Keep deliberate choices.** The repository's instructions, its design or frontend document and
  its theme win over a principle. If you can't tell whether something was deliberate, leave it and
  report it.
- **Use what the project has.** Build from its components, tokens and libraries. Add no dependency.

## Work

1. Read the repository's instructions and any document that records its interface rules.
2. Write one sentence on what a person comes to the screen to do. That names the primary action.
3. Apply the principles in order: choose the actions, group the content, pick what stands out, then
   place the controls.
4. Open the screen in a browser at phone and desktop width and go through each **Look for** line. If
   you can't run the app, read the code and say that you did not see it rendered.

## Principles

### Choice overload

Fewer options make it easier to decide.

- **Rule:** Keep a toolbar to 2 or 3 actions. Show the ones people use most and put the rest in one
  "More" menu.
- **Look for:** a toolbar, card or row with four or more visible actions.

### Law of proximity

Things close together look related.

- **Rule:** Keep text tight to the thing it describes. Leave clearly more space between groups than
  inside one.
- **Look for:** a label as close to the field above as to its own, a caption or error message far
  from its subject, a heading halfway between two sections.

### Von Restorff effect

The thing that looks different gets noticed.

- **Rule:** Use one primary button per page, for the action named in step 2. Make the others quiet.
  An open dialog counts as its own page.
- **Look for:** two filled buttons in view, or a badge, banner or color that stands out more than the
  primary button without needing attention first.

### Fitts's law

Bigger, closer targets are easier to hit.

- **Rule:** Put a control right next to what it changes, and make its whole visible area clickable.
- **Look for:** an edit button across the page from its value, a filter far from its list, a small
  icon that responds only on the glyph.

## When principles pull apart

- A control next to every item can crowd the screen. Keep the most used one beside the item and move
  the rest to that item's menu.
- A destructive action stays easy to find but apart from the action people use most, so that a near
  miss does no harm.

## Report

Finish with:

- what you changed, grouped by screen, with the principle behind each change
- where you moved any action that is no longer visible
- what you left alone because it may be deliberate
- what you could not check
