# Rulings and what guards them

One line per ruling: what was decided, and the test or written rule that fails if it is undone.

- **JadeFall series name first, game name after** (Hector 2026-11-30, `b40757c`): page title, og/twitter title, manifest name and description, both READMEs. Guard: `tests/series-name.test.mjs`, run on every push and pull request by `.github/workflows/rulings.yml`.
