---
kind: explanation
target: {name of the system}
platform_ref: {optional platform identifier of the system's root, e.g. a project or folder}
status: draft
sources:
  - id: src-1
    kind: reviewer
    ref: "reviewer, YYYY-MM-DD"
last_verified: YYYY-MM-DD
sensitivity: normal
---

# System: {Name}

Written from the reviewer-confirmed map (`map.md`). Every box and arrow comes from the map; arrows
from `[inferred]` rows end with "(inferred)".

## Purpose

What the system is for and who uses it, one or two sentences. Label the claim.

## Context

The system as one box, with its users and the external systems it exchanges data with.

```mermaid
C4Context
  title {Name}: context
  Person(user, "{User group}")
  System(sys, "{Name}", "{One-line purpose}")
  System_Ext(ext, "{External system}")
  Rel(user, sys, "{relation}")
  Rel(ext, sys, "{relation}")
```

## Containers

The main parts inside the system and how they interact. One box per documented part.

```mermaid
C4Container
  title {Name}: containers
  System_Boundary(sys, "{Name}") {
    Container(app, "{App}", "{Technology}")
    ContainerDb(store, "{Data store}", "{Technology}")
  }
  Rel(app, store, "{relation}")
```

## Parts

| Part | Kind | Page |
|---|---|---|

## Flows

Links to explanation pages that describe processes through this system.

## Unknowns

- Parts or interactions not yet on this page, so not yet in the diagrams.
