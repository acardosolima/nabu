---
kind: reference
target: {name of the component or resource}
platform_ref: {optional platform identifier}
status: draft
sources:
  - id: src-1
    kind: code
    ref: "{repository @ commit | tool, YYYY-MM-DD | document id | reviewer, YYYY-MM-DD}"
last_verified: YYYY-MM-DD
sensitivity: normal
---

# {Name}

## Purpose

One or two sentences: what it does and for whom. Label the claim. `[extracted]`

## Resources

The platform resources that make up this component (one row when it is a single resource).
Identifiers belong here, not in the behavior prose.

| Name | Kind | Identifier | Source version |
|---|---|---|---|

## Interface

What triggers or calls it, what it receives, what it returns or changes. Property names and
types belong here. No values.

## Interactions

The Source cell cites a source `id` from the front matter.

| From | Relation | To | Evidence | Source |
|---|---|---|---|---|

## Generated API docs

Only for components with code. Record the one command that generates the API docs, and link
to where they are published. Delete this section otherwise.

Command: `{command}` `[extracted]`

## Decisions

Links to ADRs that shaped this component, if any.

## Unknowns

- What could not be read, and who or what could answer it.
- **Conflicts:** when two sources disagree, record both claims, each with its label and source.
  Do not choose between them.
