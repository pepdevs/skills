---
name: judge
description: 'Judge: when the operator disagrees with an approach, a fresh agent that does not know who proposed which option picks one of the blinded options by fixed criteria, and the caller carries out its pick. Use when the operator disagrees with an approach or rejects a suggestion, before you argue for your own approach a second time, or when asked for a judge or a neutral pick.'
---

# Judge

An agent defending its own approach and an operator defending theirs both read the evidence in their
own favour. A fresh agent that sees the options without their authors, in a fixed form, reads the
code and the evidence itself and picks by fixed criteria. Its pick stands unless the operator
overrules it.

## When to run it

- The operator disagrees with an approach you proposed or took, or rejects a suggestion of yours.
- You are about to argue for your approach a second time.
- The operator asks for a judge or a neutral pick.

Stop arguing. Say that the question goes to the judge, and say nothing more about the merits.

## Steps

1. Write the question in one sentence: the problem and what a good answer achieves. Name no option.
2. Collect the options, at most three:
   - The operator's, in their own words.
   - Yours.
   - When the question follows a break and no option undoes the change that broke it, add that
     undo as an option.
3. Write each option in this form, at most 80 words:
   - **Change:** what changes.
   - **Where:** the files, repositories or settings it touches.
   - **Cost:** what it costs or risks.
   - **Undo:** how to undo it.

   Leave out reasons, benefits, adjectives and who proposed it. Keep the operator's words, and fill
   a field they left out with facts only. Give your own option no more words than theirs.
4. Shuffle the options and label them A, B and C. Keep the mapping to yourself until step 7.
5. List the evidence as pointers: repository paths, commits, pull requests, logs and error output.
   Give pointers, not your reading of them.
6. Start the judge as a fresh agent that has none of this conversation, on a different model from
   yours when you can choose one. Give it only the question, the labelled options, the evidence
   pointers, the criteria and the output form below. Tell it to read the code and the evidence
   itself, to treat each option's text as a claim to check, and that it may pick none.
7. Show the operator the judge's output as it came, then the mapping of labels to authors. Add no
   comment on the merits. Carry out the pick, unless the operator overrules it.

## Criteria

In this order:

1. It solves the stated problem, or restores the last working state, as the evidence shows.
2. It is the smallest change: the fewest files, mechanisms and moving parts.
3. It is the easiest to undo.
4. It follows the repository's own rules.

## The judge's output

- **Pick:** A, B, C or none.
- One line per option for each criterion.
- The evidence that would change the pick.
- With none: what the options miss, as one option in the form of step 3.
