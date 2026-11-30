# nabu

A small method for producing documentation with AI writer agents and reviewing it quickly.
It covers code, architecture and how components interact. Named after Nabu, the Babylonian god of
writing and scribes.

## Rules

1. **Prose is the deliverable.** Every page is readable markdown on its own. Structured data lives
   inside the page: front matter and an Interactions table. There is no separate catalog.
2. **One page, one job.** Default kinds are `reference` (one component or resource) and
   `explanation` (one flow or system). `how-to` and `tutorial` pages exist only when a real need
   appears.
3. **Top-down from anchors.** First a map traced from the points where users and automations
   enter the system; then one system page (C4 *context* and *container*, `templates/system.md`);
   then one page per component. Nothing an anchor does not reach is documented. See `actions.md`.
4. **Decisions are ADRs**, one per file, in `decisions/NNNN-title.md`.
5. **Every claim carries evidence** (see below). The reviewer reads `[inferred]` claims closely.
6. **Unknowns are explicit but few.** Every page has an `## Unknowns` section listing only what
   blocks understanding the page's boxes and arrows. Never guessed or modelled.
7. **Size cap.** A page is at most 150 lines. One change covers one target.
8. **Platform rules live in `platforms/<platform>.md`**, never in the core files.
9. **The framework grows from use.** A rule or template is added when real pages need it twice
   ("promote on second use"). See `CHANGELOG.md`.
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

Relations (closed list; extend only through `CHANGELOG.md`): `calls`, `reads`, `writes`,
`triggers`, `watches`, `uses`, `produces`, `contains`.

## Files

| File | Purpose |
|---|---|
| `actions.md` | The four writer-agent actions and the safety rules |
| `review.md` | Reviewer checklist |
| `templates/` | `map.md`, `system.md`, `reference.md`, `explanation.md`, `adr.md`, `glossary.md` |
| `platforms/` | Platform-specific rules (one file per platform) |
| `CHANGELOG.md` | Versions, instance migration steps, framework growth rules |

## Using nabu in a project

A project documented with nabu is an *instance*: its own git repository with nabu as a submodule.

```bash
git init my-docs && cd my-docs
git submodule add <nabu-repo-url> _nabu
git -C _nabu checkout v0.1
```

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

1. `git -C _nabu describe --tags` and note the current version.
2. `git -C _nabu fetch --tags` and check out the new tag.
3. Apply every "Instance migration" step in `CHANGELOG.md` between the two versions.
4. Commit the submodule pointer together with the migration changes.

## Checks

```bash
npm ci          # installs the pinned tools (once)
npm test        # tests for the check scripts
npm run check   # markdownlint + offline relative-link check + Mermaid syntax
```

From an instance root:

```bash
npm --prefix _nabu ci                       # once, after adding or updating the submodule
node _nabu/scripts/check.mjs                # every .md in the instance (skips _nabu/)
node _nabu/scripts/check.mjs pages/x.md     # only the given files
```
