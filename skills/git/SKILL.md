---
name: git
description: 'Git: branches named by commit type, Conventional Commits and one pull request per branch. Use when asked to inspect or stage changes, create branches, commit, push, open a pull request, or clean up merged branches.'
---

# Git

These are the author's Git preferences. A repository's `AGENTS.md` or a repository-specific Git skill
overrides any rule here. `writing-style` owns the prose of commit messages and pull requests.

## Workflow

1. **Branch.** On `main`, create `<type>/<lisp-case description, 5 words max>`,
   where `<type>` is the commit type: `feat/add-refresh-token-support`. Already
   off `main`, stay on the current branch.
2. **Commit.** One commit per logical change; split unrelated work.
3. **Push.** `git push -u origin <branch>`. Never push to `main`.
4. **Pull request.** Open it with `gh pr create`. For several related pull requests, load the
   `gh-stack` skill and submit them as a stack.
5. **Merge.** Follow the merge authority in the active instructions. Without one, leave the merge
   to the user. Merge with a squash merge, `gh pr merge <pr> --squash --delete-branch`, so `main`
   takes one commit per pull request.

6. **Clean up.** After a merge, delete the merged work without asking, then report. The user's
   instruction to clean up is the standing authorization. A branch is merged when `main`
   contains it or when its pull request is merged on GitHub, so squash-merged branches count.
   `git branch --merged` alone misses them.
   1. Remove the merged branch's worktree with `git worktree remove <path>`, and delete the
      folders you created for the work: a scratch clone, build output outside tracked files.
   2. Delete the local branch with `git branch -d <branch>`. For a squash-merged branch, use
      `git branch -D <branch>` after `gh pr list --head <branch> --state merged` shows its pull
      request.
   3. Delete the remote branch with `git push origin --delete <branch>` if it still exists.
      The pull request's Restore branch button brings one back.
   4. Sweep the repository. Apply steps 1 to 3 to every other merged local branch, with the
      worktrees you created for them. Then run `git worktree prune`.
   5. Keep unmerged branches, a branch checked out in another session's worktree, that worktree,
      a worktree with changes, the worktree you run in, and every folder you did not create.
      The tool that created the worktree you run in removes it. Never force a removal: no
      `--force` on `git worktree remove`. List a worktree that refuses removal as kept.
   6. List what you deleted and what you kept, each branch and folder on one line.

State the branch name, each commit subject, the pull request URL, and the clean-up list in your
response.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org):
`<type>(optional-scope): imperative description`

```txt
feat(auth): add refresh token support
fix(api): handle null product prices
feat(api)!: rename tenant header format
```

Allowed types are the `@commitlint/config-conventional` set: `feat`, `fix`, `refactor`, `docs`,
`test`, `chore`, `perf`, `ci`, `build`, `style`, `revert`.

- Scope is the affected area (`products`, `cache`, `github-actions`). Omit a vague scope such as
  `code` or `files`.
- `!` marks a breaking change; explain it in a `BREAKING CHANGE:` body section.
- Write a body only when the subject is not enough, and use it to explain why.
