---
title: Git Stash
category: Developer Tools
description: Temporarily save, inspect and restore uncommitted changes
---

<section markdown="1">
## Save changes

```bash
git stash                   # Tracked changes
git stash push -m "WIP"     # Named stash
git stash push -u           # Include untracked
git stash push -a           # Include ignored too
git stash push --keep-index # Keep staged changes
git stash push --staged     # Stash staged only
```

By default, stash saves staged and unstaged tracked changes, then restores the working tree and index to HEAD.
</section>

<section markdown="1">
## Select changes

```bash
git stash push -p           # Select hunks
git stash push -- src/app.c # Specific file
git stash push -m "Fix" -- src/
```

Use pathspecs or interactive patch mode to stash only selected changes.
</section>

<section markdown="1">
## List and inspect

```bash
git stash list
git stash show
git stash show -p
git stash show -p 'stash@{1}'
git stash show -p -u 'stash@{0}'
```

`stash@{0}` is the newest entry. Indices change when entries are added or removed.
</section>

<section markdown="1">
## Restore changes

```bash
git stash apply
git stash apply 'stash@{1}'
git stash pop
git stash pop 'stash@{1}'
git stash apply --index
git stash pop --index
```

Apply keeps the stash. Pop removes it after successful application. Use --index to attempt to restore the original staging state.
</section>

<section markdown="1">
## Remove stashes

```bash
git stash drop 'stash@{0}'
git stash clear
```

Drop removes one entry; clear removes all entries. Inspect before deleting, especially if changes have not been committed.
</section>

<section markdown="1">
## Restore into a new branch

```bash
git stash branch feature/recovered
git stash branch feature/fix 'stash@{1}'
```

Creates a branch from the original stash base and applies the saved changes. On success, the referenced stash entry is dropped.
</section>

<section markdown="1">
## Switch tasks temporarily

```bash
git stash push -u -m "WIP: Docker sheet"
git switch master
# Review or perform urgent work
git switch develop
git stash pop
```

Assumes you started on develop. Commit or stash any new changes before switching back.
</section>

<section markdown="1">
## Resolve conflicts

```bash
git stash pop
git status
# Edit conflicting files
git add <resolved-file>
# Commit when ready
git stash list
```

A conflicting pop keeps the stash. After confirming the restored changes are safe, drop the correct entry manually. There is no dedicated stash-pop abort command.
</section>

<section markdown="1">
## Recover a dropped stash

```bash
git fsck --unreachable
git show <candidate-commit>
git stash apply <stash-commit>
```

Recovery is not guaranteed: the stash commit must still exist and be identifiable before garbage collection removes it.
</section>

<section markdown="1">
## Gotchas

- Stashes are local; git push does not publish them.
- Stashes are shared across linked worktrees.
- Untracked files require -u; ignored files require -a.
- Stashes can be applied on a different branch, but conflicts may occur.
- Prefer apply when you want to verify changes before dropping the stash.
- Use commits for durable checkpoints.

[Official Git stash reference](https://git-scm.com/docs/git-stash)
</section>
