# nabu

[![license](https://img.shields.io/badge/license-MIT-blue.svg)][license]
[![release](https://img.shields.io/github/v/release/acardosolima/nabu)][releases]

[license]: LICENSE
[releases]: https://github.com/acardosolima/nabu/releases

A small method for producing documentation with AI writer agents and reviewing it quickly.
What a correct result is, is in `spec.md`. This file and `actions.md` say how to produce it.
It covers code, architecture and how components interact. Named after Nabu, the Babylonian god of
writing and scribes.

## Rules

1. **Prose is the deliverable.** Every page is readable markdown on its own. Structured data lives
   inside the page: front matter and an Interactions table. There is no separate catalog.
2. **One page, one job.** Closed kinds are `reference`, `explanation`, `decision` and `map`.
   `how-to` and `tutorial` pages exist only when a real need appears. See `spec.md`.
3. **Top-down from anchors.** First a map traced from the points where users or unattended jobs
   enter the system; then one system page (C4 *context* and *container*, `templates/system.md`);
   then one page per confirmed part. Coverage states are in `spec.md`. See `actions.md`.
4. **Decisions are ADRs**, one per file, in `decisions/NNNN-title.md`.
5. **Every claim carries evidence** (see below). The reviewer reads `[inferred]` claims closely.
6. **Unknowns are explicit.** Silence is not absence. Coverage states and the `## Unknowns` rule
   are in `spec.md`. Never guessed or modelled.
7. **Size cap.** A page is at most 150 lines. One change covers one target.
8. **Platform rules live in `platforms/<platform>.md`**, never in the core files.
9. **The framework grows from use.** A rule or template is added when real pages need it twice
   ("promote on second use"). Released changes are recorded in `CHANGELOG.md`.
10. **Code is generated, not transcribed.** Per-function and per-module docs come from the
    repository's own generator (TypeDoc, JSDoc, Sphinx, rustdoc, ...). The agent writes only
    purpose, architecture, interactions and decisions. See `actions.md`.

## Evidence labels

Placed inline after a claim or in the Evidence column of a table.

| Label | Meaning | Set by |
|---|---|---|
| `[extracted]` | Read from a structured source: code, config, platform metadata | Agent |
| `[inferred]` | Derived from names, free text, conventions or interpretation | Agent |
| `[unknown]` | Could not be read; stated, not guessed | Agent |
| `[confirmed]` | Validated by a human | Reviewer only |

## Interactions

Pages that describe interacting parts include this table. Flow diagrams are drawn from it.

| From | Relation | To | Evidence | Source |
|---|---|---|---|---|

Relations (closed list; meanings and extensions are in `spec.md`): `calls`, `reads`, `writes`,
`triggers`, `watches`, `uses`, `produces`, `contains`.

## Files

| File | Purpose |
|---|---|
| `spec.md` | What a correct result is |
| `actions.md` | The four writer-agent actions and the safety rules |
| `review.md` | Reviewer checklist |
| `templates/` | `map.md`, `system.md`, `reference.md`, `explanation.md`, `adr.md`, `glossary.md` |
| `platforms/` | Platform-specific rules (one file per platform) |
| `CHANGELOG.md` | Release notes, written by the release workflow |

## Using nabu in a project

A project documented with nabu is an *instance*: its own git repository with nabu as a submodule.

```bash
git init my-docs && cd my-docs
git submodule add <nabu-repo-url> _nabu
git -C _nabu checkout v0.0.1
```

Pin `_nabu` to a release tag (`vX.Y.Z`), never to a branch. `v0.0.1` is the first
release. Later tags are on the [releases page][releases].

Instance layout:

```text
my-docs/
  _nabu/                 # this repository, pinned at a tag; never edited here
  AGENTS.md              # tells writer agents to follow _nabu/actions.md (+ platform file)
  map.md                 # raw map traced from the anchors (reviewer corrects it first)
  pages/                 # reference, explanation and system pages; one folder per component
  pages/glossary.md      # domain terms and acronyms, shared by all pages
  decisions/             # ADRs
  framework-feedback.md  # gaps found while documenting, proposed back to nabu
```

### Updating an instance

A release does not update an instance by itself. The version on an instance is
the tag `_nabu` is checked out at.

1. `git -C _nabu describe --tags` and note the current version.
2. `git -C _nabu fetch --tags` and check out the new tag.
3. Read the entries in `_nabu/CHANGELOG.md` between the two versions. Apply any
   instance migration noted there.
4. Commit the submodule pointer together with those changes.

## Releases

Pushing to `master` runs `.github/workflows/release.yml`. It versions this
repository from conventional commits, writes `CHANGELOG.md`, tags `vX.Y.Z`, and
publishes a GitHub release. The first release, while no release tag exists, is
`v0.0.1`. This repository is not published to npm. The release is the tag.
The job pushes that commit and tag with the `RELEASE_TOKEN` secret, which is
what the master ruleset allows to bypass the pull-request rule.

`feat` bumps the minor version. `fix` and `perf` bump the patch version. A
`BREAKING CHANGE:` footer bumps the minor version while the major version is 0,
and the major version from 1.0.0 on. `chore`, `docs`, `ci`, `refactor`, `test`,
`style` and `build` do not bump the version. Do not edit the `version` field
in `package.json` by hand.

When a change requires an instance to do something after moving `_nabu`, put
the steps in the commit body as a paragraph that starts with `NOTICE:`. The
release notes copy that paragraph.

## Checks

```bash
npm ci          # installs the pinned tools (once)
npm test        # tests for the check scripts
npm run check   # markdownlint, relative links, Mermaid syntax, instance page rules
```

From an instance root:

```bash
npm --prefix _nabu ci                       # once, after adding or updating the submodule
node _nabu/scripts/check.mjs                # every .md in the instance (skips _nabu/)
node _nabu/scripts/check.mjs pages/x.md     # only the given files
```
