---
title: Git Worktree
category: Developer Tools
description: Work on multiple branches in separate directories
---

<section markdown="1">
## List worktrees

```bash
git worktree list
git worktree list --porcelain
```

Each worktree has its own working directory, HEAD and index, while sharing repository objects and refs.
</section>

<section markdown="1">
## Existing branch

```bash
git worktree add ../project-dev develop
```

The branch must not already be checked out in another worktree.
</section>

<section markdown="1">
## New branch

```bash
git worktree add -b feature/login \
  ../project-login develop
```

Create a branch from develop and check it out in a separate directory.
</section>

<section markdown="1">
## Detached HEAD

```bash
git worktree add --detach ../review HEAD
git worktree add --detach ../release v1.0
```

Useful for reviewing commits, testing releases or temporary experiments.
</section>

<section markdown="1">
## Work independently

```bash
cd ../project-login
git status
git add <file>
git commit -m "Implement login"
git push -u origin feature/login
```

No need to stash or switch branches in the original directory.
</section>

<section markdown="1">
## Move or remove

```bash
git worktree move ../project-login ../login
git worktree remove ../login
```

Removal normally requires a clean linked worktree. Removing a worktree does not delete its branch. The main worktree cannot be moved or removed with these commands.
</section>

<section markdown="1">
## Maintenance

```bash
git worktree prune --dry-run
git worktree prune
git worktree repair
```

Prune stale metadata after a directory is deleted manually. Repair links after manual moves; prefer worktree move when supported.
</section>

<section markdown="1">
## Lock and unlock

```bash
git worktree lock --reason "External drive" ../review
git worktree unlock ../review
```

Lock protects linked worktree metadata from pruning and prevents normal moving or removal.
</section>

<section markdown="1">
## Personal Cheatsheets example

```bash
# From the original repository
git fetch origin
git worktree add -b feature/docker \
  ../cheatsheets-docker origin/develop
cd ../cheatsheets-docker
# Edit _cheatsheets/docker.md
git add _cheatsheets/docker.md
git commit -m "Add Docker cheatsheet"
git push -u origin feature/docker
```

Open a PR into develop. After merging and confirming your work is saved, remove the linked worktree from the original repository.
</section>

<section markdown="1">
## Gotchas

- A branch normally cannot be checked out in two worktrees at once.
- Uncommitted changes are separate; branches and commits are shared.
- Stashes are shared across worktrees.
- Dependencies and ignored build files may need separate setup.
- Prefer worktree remove over deleting directories manually.
- Avoid forced removal unless you intend to discard local changes.

[Official Git worktree reference](https://git-scm.com/docs/git-worktree)
</section>
