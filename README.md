# Count add / remove / hold moves into a steady or churn label

> **Trust:** `educational-reference`  
> **Catalog:** `wax-ecosystem-blueprint-catalog` (private index; not this public course)

**One-sentence goal:** Teach a pure count of caller-supplied liquidity moves that labels the list `empty`, `steady`, or `churn` when removes outnumber adds — without claiming a live Alcor profile.

**Real code:** `npm test`. **Does not** parse history, compute fees, or broadcast.

The course is [EDUCATION.md](EDUCATION.md) (beginner, intermediate, masterclass).

## What is true (executed)

| Rule | Result |
| --- | --- |
| `profile(SAMPLE_MOVES)` | adds 1, removes 2, holds 1, label `churn`, maxRemoveStreak 2, netAdds −1 |
| `profile(["add", "remove"])` | label `steady` (equal is not churn) |
| `profile([])` | label `empty` |
| `profile(["remove", "hold", "remove"])` | maxRemoveStreak **1** (hold breaks the run) |
| `compareProfiles(SAMPLE, [add, remove])` | netAddsDelta **−1**, aMoreNegative true |
| unknown move | throws / `profileFromStrings` returns ok false |

## What is in the repo

| Piece | Role |
| --- | --- |
| `src/profile.ts` | `profile`, `profileFromStrings`, **`compareProfiles`**, sample |
| `src/profile.test.ts` | counts, streak, compare, unknown |
| `src/Demo.tsx` | interactive move list |
| [docs/API-USAGE.md](docs/API-USAGE.md) | Not Alcor |

## Run

```bash
npm install
npm test
npm run dev
```

## Related

- [wax-lp-fee-lifecycle-auditor](https://github.com/pixel-journey/wax-lp-fee-lifecycle-auditor)
- [wax-alcor-pool-migration-tracker](https://github.com/pixel-journey/wax-alcor-pool-migration-tracker)

MIT — Pixel Journey
