# Contributing

All git and GitHub content is written in English: branches, commits, pull requests, issues.

## Branches

Start from an up-to-date `main`:

```bash
git fetch origin
git checkout -b <type>/<issue-number>-<short-description> origin/main
```

Types: `feat`, `fix`, `chore`, `ci`, `docs`, `refactor`, `perf`, `test`, `style`.

Example: `feat/12-search-by-type`. Never commit directly on `main`.

## Commits

Format: `type(scope): imperative subject in English`

- Types: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `style` (visual only), `ci`, `build`, `chore`.
- Subject lowercase, no trailing period, 72 characters maximum.
- One subject per commit. If the message needs "and", split the commit.
- Body: why the change was made, in short bullets. Footer: `Fixes #N` only when every acceptance criterion is met, otherwise `Refs #N`.
- Never rewrite a commit that is already pushed.

The `commit-msg` hook in `.githooks/` rejects messages that break this format. Enable it once per clone:

```bash
git config core.hooksPath .githooks
```

## Pull requests

One pull request per subject, titled the same way as a commit. Body:

```markdown
## Summary

## Changes

## Testing

## Notes
```

`Testing` lists the commands actually run and their result. Wait for CI before asking for a review, and do not merge without approval.
