# Changelog

Each release has an entry. Tags are cut from this file, never by hand.

## How nabu grows

- Gaps found while documenting a project go to that instance's `framework-feedback.md`.
- A gap becomes a framework change when real pages need it **twice** ("promote on second use").
- Every change is logged here, with the instance migration steps it requires.

## Entry format

```markdown
## vX.Y.Z (YYYY-MM-DD)

### Changes
- What changed and why.

### Instance migration
- Steps an instance must apply after moving `_nabu` to this version, or "None".
```

## v0.4.0 (unreleased)

### Changes

- Code is generated, not transcribed: per-function and per-module documentation comes from the
  repository's own generator (TypeDoc, JSDoc, Sphinx, rustdoc, ...). The agent writes only
  purpose, architecture, interactions and decisions, and records the generator command. New rule
  in `README.md` and section in `actions.md`; `platforms/foundry.md` code-repository rule updated.

### Instance migration

- Replace hand-written per-function / per-module tables on code-repository pages with the
  architecture + runtime path, plus the generator command and a link to the published API docs.

## v0.3.0 (unreleased)

Documenting the first system bottom-up produced too much irrelevant information, because nothing
decided what mattered. This version makes the work top-down.

### Changes

- `inventory` action and template replaced by `map` (`templates/map.md`): trace from anchors
  (user entry points, execution entry points) with lineage and definitions; the reviewer corrects
  the raw map before pages are written.
- Order of work: map → system page → one page per component (`actions.md`).
- Relevance rule: nothing an anchor does not reach; no platform notes or diagrams, test apps,
  out-of-scope lists or lists of read-only types; Unknowns only when they block understanding.
- Reviewer statements are cited `reviewer, YYYY-MM-DD` and labelled `[confirmed]`.
- Foundry: anchors are Carbon workspaces, entry Workshop modules and the actions automations run;
  folders are not evidence; component grouping by name prefix is `[inferred]`.
- System template: written from the confirmed map, not from existing pages.
- The environment is the source of truth; read it through the platform's tools. A local copy
  (clone, download, export) may be stale, so use one only when pinned to a version and verified
  against the environment. Code repositories are documented from their source, cited
  `repository @ commit, path:line`. AIP Logic and Pipeline Builder internals that no tool can read
  are `[unknown]` (a capability limit, not a rule).

### Instance migration

- Replace inventory pages with one `map.md` traced from anchors.
- Rewrite component pages to cover only their box and arrows on the system page.
- Remove pages that the relevance rule excludes.

## v0.2.0 (unreleased)

Lessons from documenting the first real component.

### Changes

- Inventory template has a `Location` column (where the item sits inside the scope).
- Foundry: a folder inventory must also list ontology types and published functions in a separate
  table, from repository imports, action definitions and lineage; code is read at a pinned commit
  and cited as `path:line`; function-backed actions are documented with their function; a
  component made of several resources gets `pages/<component>/` with `system.md` as entry point.
- Procedure: every source is pinned (commit hash, tool and date, document identifier).
- Procedure: disagreements between sources go under a **Conflicts** bullet in `## Unknowns`, both
  sides labelled; the agent does not choose.
- New `templates/glossary.md`; actions add new terms to `pages/glossary.md` in the same change.
  Domain pages use many acronyms a reviewer cannot judge without definitions.
- Reference template has a `Resources` section listing every platform resource of the component
  with its identifier and source version.
- ADR template: `status` is the page review state (as in every template); the decision's own
  state moves to `decision_status`. The two meanings collided on the first real ADR.
- System pages: C4 relations from `[inferred]` rows end with "(inferred)", since Mermaid C4 has
  no dashed arrows.

### Instance migration

- Inventory pages: add the `Location` column; list ontology types and functions in their own table.
- Reference pages: add a `## Resources` section.
- Create `pages/glossary.md` from `_nabu/templates/glossary.md` and move term definitions there.
- ADRs: set `status` to the page review state and move the decision state to `decision_status`.

## v0.1.0 (unreleased)

### Changes

- First version: rules, evidence labels, Interactions table, four writer-agent actions, safety
  rules, review checklist, five templates (including `system.md` for C4 context and container
  views, built bottom-up from existing pages), Foundry platform file, `npm run check`.
- Checks (spike result, 2026-11-28): all run offline once installed. markdownlint-cli2 0.24.2;
  relative-link check is a stdlib script (`scripts/lib/links.mjs`); Mermaid syntax uses
  mermaid 12.4.0 with jsdom 31.0.1 (`scripts/lib/mermaid.mjs`). External links are not checked.
- `npm audit` reports 4 low-severity advisories in katex, pulled in by markdownlint for math
  rendering that nabu does not use. Accepted for now.

### Instance migration

- None (first version).
