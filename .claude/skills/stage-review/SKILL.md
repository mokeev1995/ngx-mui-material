---
name: stage-review
description: Review the commit that ends a stage of the plan, record the findings and fix them in a follow-up commit. Use right after every stage commit.
---

# Stage review

1. Find the stage commit: `git log --oneline -5`. The review covers `git show <sha>` (or the range of the stage).
2. Run the code review on it: `/code-review high <sha>` (the `code-review` skill).
3. Go through [`docs/reviews/CHECKLIST.md`](../../../docs/reviews/CHECKLIST.md) item by item.
4. Check the docs by hand (from stage 4): `preview_start docs` → the new pages, demos, code tabs, playground, dark theme, the RU build.
5. Write `docs/reviews/stage-NN.md`:
   ```md
   # Ревью этапа NN — <название>

   Коммит: <sha> · Дата: YYYY-MM-DD

   | #   | Находка | Серьёзность     | Решение                                      |
   | --- | ------- | --------------- | -------------------------------------------- |
   | 1   | …       | important / nit | исправлено в <файл> / не исправлено: причина |
   ```
6. Fix the findings test-first, `npm run verify`.
7. Commit: `fix(<scope>): address stage NN review` (or `refactor`/`test`/`docs` by the nature of the changes). With no findings: `docs(repo): record stage NN review` with the review file only.
8. ROADMAP: the stage row → ✅ with both commit hashes (`track-roadmap`).
9. Ask the user whether to push. Never push without a yes.
