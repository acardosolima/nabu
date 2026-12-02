# nabu Plans.md

作成日: 2026-12-02

Purpose: Make the method followable for a capture whose platform may disappear,
without adding a second catalog or a domain ontology.

team_validation_mode: subagent

Spec delta: `spec.md` (written with this plan). README must point at it and
must not grow a second copy of the procedures.

formatter_baseline: configured
formatter_baseline_evidence: `.markdownlint-cli2.jsonc`, `npm run check`, `npm test`
formatter_baseline_action: none
Reason: markdown is already linted. The new checker is covered by `node --test`.
No new linter and no mass reformat.

---

## Phase 1: Make the current method agree with itself

Purpose: An agent following the templates and the review command files facts in
the place the contract names.

| Task | 内容 | DoD | Depends | Status |
|------|------|-----|---------|--------|
| 1.1 | `[Contract]` `[lane:gate]` `[tdd:skip:docs-contract]` Point `README.md` at `spec.md`. Do not copy procedures into `spec.md`. | `README.md` links to `spec.md`. `spec.md` has Purpose, Users And Workflows, Core Rules, Data And Contracts, Non-Goals, Open Decisions, Links. `npm run check` exits 0. | - | cc:完了 [34ba3e8] |
| 1.2 | `[Docs]` `[lane:gate]` `[tdd:skip:docs-only]` Fix the reviewer find command. | `review.md` searches `map.md`, `pages/`, and `decisions/`. The command does not name `index`. | - | cc:完了 [34ba3e8] |
| 1.3 | `[Contract]` `[lane:gate]` `[tdd:skip:docs-contract]` Close template contradictions. | `templates/reference.md` has a slot for the generator command and does not ask for a per-function list. `templates/explanation.md` says the table is canonical and a sequence diagram is allowed only when each message is a row. `templates/map.md` uses `kind: map`. Unknowns sections in `reference.md` and `explanation.md` show a Conflicts bullet. `npm run check` exits 0. | 1.1 | cc:完了 [34ba3e8] |
| 1.4 | `[Contract]` `[lane:gate]` `[tdd:skip:docs-contract]` Put the source record shape on the templates. | Each page template's `sources` example has `id`, `kind`, and `ref` as specified in `spec.md` Data And Contracts. The Source column text says it cites a source `id`. | 1.1 | cc:完了 [34ba3e8] |
| 1.5 | `[Contract]` `[lane:gate]` `[tdd:skip:docs-contract]` Move Foundry examples out of the general procedure, and reset status on update. | `actions.md` order of work does not name workspaces, modules, automations, lineage, or name prefixes. Those sentences are in `platforms/foundry.md`. `actions.md` says `update` sets `status: draft`. | 1.1 | cc:完了 [34ba3e8] |

## Phase 2: Capture gaps without a second graph

Purpose: A name the anchor trace saw, and a thing that could not be read, are
not mistaken for things that do not exist.

| Task | 内容 | DoD | Depends | Status |
|------|------|-----|---------|--------|
| 2.1 | `[Contract]` `[lane:gate]` `[tdd:skip:docs-contract]` Add coverage to the map template. | `templates/map.md` has a coverage column whose only values are `reached`, `seen-but-not-reached`, and `unreadable`. The template says a folder listing is not evidence of seen, and a seen-but-not-reached row has no behavior prose. `sensitivity` is `restricted`. | 1.3 | cc:完了 [34ba3e8] |
| 2.2 | `[Platform]` `[lane:gate]` `[tdd:skip:docs-only]` Narrow the Foundry page rules. | `platforms/foundry.md` says an explanation page may record trigger, action, and effect, and must not record widgets, layout, screens, or variables. A component entry page is not `templates/system.md`. Property names and types go in Interface. Link types go in Interactions. No values. | 1.5 | cc:完了 [34ba3e8] |

## Phase 3: Fail closed on required claims

Purpose: A page with a missing evidence label does not pass the check.

| Task | 内容 | DoD | Depends | Status |
|------|------|-----|---------|--------|
| 3.1 | `[Test]` `[lane:gate]` `[tdd:required]` Add failing page-rule fixtures before the checker. | `npm test` fails on the new tests, and fails because the checker is missing, not because of a typo. Fixtures: unlabeled required claim; missing `## Unknowns`; relation `invokes`; 151 lines; `last_verified` not `YYYY-MM-DD`; a fail-open page that today's `check.mjs` accepts. Fixtures are synthetic. No real identifiers, names, or payloads. | 1.3, 1.4, 2.1 | cc:完了 [34ba3e8] |
| 3.2 | `[Feature]` `[lane:gate]` `[tdd:required]` Implement page rules in `scripts/lib/` and call them from `scripts/check.mjs`. | Page rules run only on instance pages (front matter `kind` in the closed set). They do not run on `templates/`, `platforms/`, `README.md`, `actions.md`, `review.md`, or `CHANGELOG.md`. A failure prints file, line, and rule id, not the matched text. No new dependency in `package.json`. `npm test` exits 0. `npm run check` exits 0. `tests/check.test.mjs` still reports lint, broken link, and mermaid errors for `tests/fixtures/broken.md`. A 150-line compliant fixture exits 0. | 3.1 | cc:完了 [34ba3e8] |

## Reject

Not tasks. Recorded so they are not silently dropped.

| Item | Why rejected |
|------|----------------|
| Entity-model page kind | No real page has needed it. Object types stay `reference` pages. A new kind would be a third catalog. |
| Mandatory sequence-diagram section | Already legal Mermaid. A required section would drift from the Interactions table. |
| Map/page edge diff | Two writable graphs. `update` is one target. A red check would be waived. |
| Generated structural map | Not needed to capture. Revisit only after pages exist and the hand map is stale. |
| Diff-aware `status: reviewed` check | The page checker cannot see the diff. The rule is in `actions.md` (task 1.5). |
| BFO or Hercules names in core | Domain content belongs in the instance glossary, labelled. |
| Graph database or catalog app | Breaks "prose is the deliverable". |
| New npm, pip, or Action dependency for the checker | Node built-ins are enough. A parser dependency is a supply-chain change this plan does not accept. |
| Writing Hercules or AGU pages in this repo | Those are an instance. Location of the existing AGU docs was not observed. That is not evidence they do not exist. |
| ESLint setup | `npm test` and `npm run check` already give a yes/no gate. |

## 事前確認

- 事項: `git push` of an implementation branch, and `gh pr create` for that branch
  理由: Phase 3 changes `scripts/` and tests; landing them is a pull request, not a push to `master`
  scope: Phase 3 / Task 3.2
- 事項: no secret read (`.env`, tokens, `RELEASE_TOKEN`, `.ssh`, Foundry credentials)
  理由: the checker and fixtures must be verifiable without secrets
  scope: Phase 3 / Task 3.1, 3.2
- 事項: no force-push, no direct push to `master`, no merge that bypasses the ruleset
  理由: `master` requires a pull request
  scope: Phase 1–3
