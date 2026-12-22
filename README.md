# Personal Cheatsheets

A compact, raylib-inspired quick-reference site built with Jekyll and GitHub Pages.

## Publish
In Settings → Pages, choose Deploy from a branch, master, / (root), then Save.

## Add a cheatsheet
Create a Markdown file in _cheatsheets with title, category and description in YAML front matter. Wrap each topic in a section with markdown="1", a level-two heading and fenced code blocks (see git.md). The homepage indexes the collection automatically.

## Local preview
Install Ruby and Bundler, then run:

    bundle install
    bundle exec jekyll serve

The site is public. Do not commit secrets.
