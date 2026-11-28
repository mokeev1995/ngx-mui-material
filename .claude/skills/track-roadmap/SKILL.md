---
name: track-roadmap
description: Keep docs/ROADMAP.md in sync with the work: mark tasks and components in progress or done, record decisions and commit hashes. Use at the start and the end of every task and stage.
---

# Track the roadmap

`docs/ROADMAP.md` is the only progress tracker (Russian).

- **Start of a task:** `[ ]` → `[~]`; component cells ⬜ → 🔄; the stage row in _Сводка этапов_ → 🔄.
- **End of a task:** `[~]` → `[x]`; cells → ✅; _Demos_ `done/total`.
- **Not doing it:** `[-]` / ⛔ with the reason in the same line. Blocked: `⏸` with the reason.
- **New facts** (a component does not exist in the installed MUI version, an extra page in MUI navigation, a new export found by inventory): add or change rows immediately.
- **Decisions and deviations from the plan:** a row in _Открытые вопросы и решения_ (`D<n>`), and update `docs/PLAN.md` if the plan itself changes.
- **End of a stage:** stage row ✅ with the stage commit and the review commit hashes and a link to `reviews/stage-NN.md`; update _Активные гейты_.

From stage 3, `npm run check:catalog` fails when the catalog and ROADMAP disagree (a `stable` catalog entry with unchecked rows, or a catalog id missing in ROADMAP).
