---
title: Git
category: Developer Tools
description: Everyday version control commands
---
<section markdown="1">
## Basics

```bash
git init           # Initialize repository
git clone <url>    # Clone repository
git status         # Working tree status
git log --oneline  # Compact history
```
</section>

<section markdown="1">
## Staging and commits

```bash
git add <file>     # Stage file
git add .          # Stage changes here
git diff           # Unstaged changes
git diff --staged  # Staged changes
git commit -m "message"
```
</section>

<section markdown="1">
## Branches

```bash
git branch         # List branches
git switch <name>  # Switch branch
git switch -c <name> # Create branch
git merge <name>   # Merge into current
```
</section>

<section markdown="1">
## Remotes

```bash
git remote -v      # List remotes
git fetch          # Fetch updates
git pull           # Fetch and integrate
git push           # Push commits
```
</section>
