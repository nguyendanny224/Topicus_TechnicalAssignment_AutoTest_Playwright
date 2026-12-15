# Topicus_TechnicalAssignment_AutoTest_Playwright

Automation test framework using Playwright and TypeScript for the Topicus technical assignment. The tests target https://demoqa.com.

## Setup

```bash
npm ci
npx playwright install
cp .env.example .env   # optional, only to override BASE_URL
```

## Run

| Command               | Scope                                            |
| --------------------- | ------------------------------------------------ |
| `npm test`            | All tests                                        |
| `npm run test:e2e`    | End-to-end                                       |
| `npm run test:api`    | API                                              |
| `npm run test:smoke`  | Smoke                                            |
| `npm run test:visual` | Visual (Chromium only, comparison skipped on CI) |
| `npm run report`      | Build and open the Allure report of the last run |
| `npm run typecheck`   | TypeScript check                                 |

Add `--headed` to watch the browser, for example `npx playwright test tests/e2e --project=chromium --headed`.

After an intended UI change, refresh the visual baseline with `npx playwright test tests/visual --update-snapshots`.

## Reports

`npm run report` builds `reports/allure-report` from the last run. Run history is kept in `reports/allure-history.jsonl`, limited to the 5 most recent runs (see `allurerc.mjs`).

## Structure

```
src/pages        Page objects (all extend BasePage)
src/components   Header, Footer, Modal
src/fixtures     Page object fixtures (test-fixtures.ts)
src/helpers      API, data and file helpers
src/utils        Constants, enums, types
src/data         Test data (JSON)
tests/           e2e, api, visual, smoke
scripts/         Global setup
reports/         Allure results, report and history (generated)
test-results/    Traces, videos, screenshots (generated)
```
