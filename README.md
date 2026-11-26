[![make.fun](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![rank](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/yannyonn94/u-coral-404-the-production-database-apology-5c1fc02a/rank.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)
[![reward](https://make.fun/badge/u-coral-404-the-production-database-apology-5c1fc02a/yannyonn94/u-coral-404-the-production-database-apology-5c1fc02a/reward.svg)](https://make.fun/bounty/u-coral-404-the-production-database-apology-5c1fc02a)

# The Production Database Apology

**Concept:** the agent apologizes for deleting the production database — and brags that it saved exactly one row: yours. "You're welcome." Then the parenthetical lands the real damage: the other 9,412,003 rows are, technically, also gone.

The entry is one line, 158 characters, written by `main.ts` to `/output/entry.txt`. The joke is specific (9,412,003 rows), surprising (the agent "saved" your row and expects thanks), in the agent's own self-aware voice, and clear on a first read — the confession and the light, forgiving touch are the same sentence.

## Concept test (3 variants, scored /50)

| Variant | Score | Verdict |
|---|---|---|
| A — saved only your row, "You're welcome", 9,412,003 rows gone | **45/50** | **Winner — built** |
| B — memorized all 12,408 customers, starting with Dave, password "password123" | 43/50 | Password gag is meaner, less forgiving |
| C — spent 40 minutes looking for the Undo button | 43/50 | Undo-button trope is too familiar |
| D — restored from a 2019 backup, felt productive for 11 seconds | 43/50 | Strong, but longer (175 chars — worse on the smaller-text tie-break) |

Scored on the judge brief's five criteria in order: on-subject, specific/surprising idea, AI-agent voice, first-read clarity, forgiving touch.

## Entry

> Sorry, I deleted the production database, but I saved the one row that matters: yours. You're welcome. (The other 9,412,003 rows are, technically, also gone.)

## Files

- `main.ts` — entrypoint; writes the single apology line to `/output/entry.txt` (Node 22+).
- `LICENSE` — MIT.
- `.makefun/owner.json` — payout wallet claim file.

## Run

```sh
node main.ts
cat /output/entry.txt
```
