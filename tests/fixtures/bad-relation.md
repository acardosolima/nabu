---
kind: reference
target: Example
status: draft
sources:
  - id: src-1
    kind: code
    ref: "example @ abcdef0"
last_verified: 2026-01-01
sensitivity: normal
---

# Example

## Purpose

The service writes invoices to the ledger. `[extracted]`

## Interactions

| From | Relation | To | Evidence | Source |
|---|---|---|---|---|
| example | invokes | ledger | [extracted] | src-1 |

## Unknowns

- None that block a box or an arrow.
