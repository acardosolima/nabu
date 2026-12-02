# Review checklist

Review the diff, not whole documents. Stop at the first failure and send it back.

1. **Checks pass.** `node _nabu/scripts/check.mjs <changed files>` exits 0.
2. **Scope.** The diff is one action on one target (see `actions.md`).
3. **Size.** No page exceeds 150 lines.
4. **Inferred claims.** Read every `[inferred]` label in the diff. For each one:
   - correct: change it to `[confirmed]`;
   - wrong or unsupported: remove the claim and say why in the commit message.
5. **Unknowns.** `## Unknowns` exists and lists real gaps, not filler.
6. **Redaction.** No personal data, case or process numbers, tax IDs, credentials or sample values.
7. **Sensitivity.** Pages listing actions, automations or permissions are `restricted`.
8. **Links and images.** Nothing copied from source text; links point to pages or known sources.
9. **Page kind.** The page does one job (`reference`, `explanation`, `decision` or `map`).
10. **Accept.** Set `status: reviewed` and merge.

Spot-check one or two `[extracted]` claims against the source. Do not read them all.

Find what needs reading:

```bash
grep -rn "\[inferred\]" map.md pages decisions
```
