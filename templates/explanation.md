---
kind: explanation
target: {name of the flow or system}
platform_ref: {optional platform identifier of the starting point}
status: draft
sources:
  - id: src-1
    kind: document
    ref: "{repository @ commit | tool, YYYY-MM-DD | document id | reviewer, YYYY-MM-DD}"
last_verified: YYYY-MM-DD
sensitivity: normal
---

# {Name}

## What it does

The outcome in business terms, one or two sentences. Label the claim. `[extracted]`

## Interactions

The table is the record. The Source cell cites a source `id` from the front matter.

| From | Relation | To | Evidence | Source |
|---|---|---|---|---|

## Diagram

A view of the Interactions table. A flowchart or a sequence diagram is allowed. Each arrow
or message is one row. Mark an `[inferred]` row with "(inferred)" in its label. Do not add
an arrow that is not a row.

```mermaid
flowchart LR
  A[From] -->|relation| B[To]
```

## Steps

1. One step per Interactions row, in execution order.

## Unknowns

- What could not be read, and who or what could answer it.
- **Conflicts:** when two sources disagree, record both claims, each with its label and source.
  Do not choose between them.
