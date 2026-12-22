---
title: Git Workflow
category: Developer Tools
description: Branch, commit, review, merge and synchronize
---

<section markdown="1">
## 1. Start from an updated branch

```bash
git switch develop
git pull --ff-only origin develop
git switch -c feature/my-change
```

Use a feature branch for isolated work, or work directly on develop for small personal changes.
</section>

<section markdown="1">
## 2. Review and commit

```bash
git status
git diff
git add <file>
git diff --staged
git commit -m "Add new cheatsheet"
```

Use `git add -p` to stage selected changes.
</section>

<section markdown="1">
## 3. Push your branch

```bash
git push -u origin feature/my-change
git push   # Subsequent pushes
```

Open a pull request from the feature branch into develop.
</section>

<section markdown="1">
## 4. Sync with develop

```bash
git fetch origin
git merge origin/develop
```

Run on your feature branch. Resolve conflicts, test and push again.
</section>

<section markdown="1">
## 5. Resolve merge conflicts

```bash
git status
# Edit conflicting files
git add <resolved-file>
git commit
git push
```

Cancel an in-progress merge with `git merge --abort`.
</section>

<section markdown="1">
## 6. Publish

```bash
git switch develop
git pull --ff-only origin develop
```

Open a pull request: develop → master. Review and merge on GitHub. GitHub Pages deploys from master when configured.
</section>

<section markdown="1">
## 7. Clean up after merge

```bash
git switch develop
git pull --ff-only origin develop
git branch -d feature/my-change
git push origin --delete feature/my-change
git fetch --prune
```

Delete only branches whose changes are safely integrated. After squash merging, Git may refuse local deletion; verify the merged PR first.
</section>

<section markdown="1">
## Temporarily save work

```bash
git stash push -u -m "WIP"
git stash list
git stash pop
```

Stash before switching branches if unfinished changes would interfere.
</section>

<section markdown="1">
## Undo safely

```bash
git restore --staged <file> # Unstage
git revert <commit>         # Reverse commit
git reflog                  # Find previous HEAD
```

Prefer revert for published commits. Avoid rewriting shared branch history.
</section>

<section markdown="1">
## Inspect history

```bash
git log --oneline --graph --all
git branch -vv
git diff origin/master...develop
```

The three-dot diff shows changes on develop since its common ancestor with origin/master.
</section>
