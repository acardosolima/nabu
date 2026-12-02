---
kind: reference
target: Example
status: draft
sources:
  - id: src-1
    kind: code
    ref: "example @ abcdef0"
last_verified: not-a-date
sensitivity: normal
---

# Example

## Purpose

The service writes invoices to the ledger. `[extracted]`

## Interactions

| From | Relation | To | Evidence | Source |
|---|---|---|---|---|
| example | calls | ledger | [extracted] | src-1 |

## Unknowns

- None that block a box or an arrow.
