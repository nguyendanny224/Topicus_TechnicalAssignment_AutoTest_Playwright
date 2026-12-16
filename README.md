# Topicus_TechnicalAssignment_AutoTest_Playwright

Automation test framework using Playwright and TypeScript for the Topicus technical assignment. The tests target the [demoqa practice form](https://demoqa.com/automation-practice-form).

## Test cases

The assignment cases are in [tests/e2e/practice-form.spec.ts](tests/e2e/practice-form.spec.ts). They run on Chromium, Firefox and WebKit.

| Test case        | Steps                                                                   | Expected result                                                         |
| ---------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| TC: Happy Flow   | Fill in all the information and submit                                  | The confirmation dialog opens and shows the submitted values            |
| TC: Unhappy Flow | Fill in all the information but leave out the mobile number then submit | The mobile field is marked as an error and no confirmation dialog opens |

Test data is in [src/data/json/testData.json](src/data/json/testData.json), including the path of the picture to upload from `src/data/images/`.

## Setup

Requires Node.js 20.19+, 22.13+ or 24+, and internet access to demoqa.com.

```bash
npm ci
npx playwright install
```

On Linux, use `npx playwright install --with-deps` to also install the system libraries.

Optional: copy `.env.example` to `.env` to point the tests at another `BASE_URL`.

## Run the e2e tests

```bash
npm run test:e2e
```

This runs both cases on all three browsers (6 tests).

To watch the browser:

```bash
npx playwright test tests/e2e --project=chromium --headed
```

To run a single case:

```bash
npx playwright test tests/e2e -g "TC: Happy Flow"
npx playwright test tests/e2e -g "TC: Unhappy Flow"
```

To step through a test, use UI mode or the debugger:

```bash
npx playwright test tests/e2e --ui
npx playwright test tests/e2e --project=chromium --debug
```

## View the report

After a test run:

```bash
npm run report
```

This builds the Allure report of the last run and opens it in the browser. Stop it with `Ctrl+C`.

Passing `--reporter` on the command line replaces the Allure reporter, but the previous results are still deleted. Create the report before such a run if you want to keep them.

The report only contains the tests of the last run, so run the set you want to report on first:

| Report for | Run first            |
| ---------- | -------------------- |
| E2E only   | `npm run test:e2e`   |
| Smoke only | `npm run test:smoke` |
| Everything | `npm test`           |

Within one report, tests are grouped by folder and file. The trend charts share one history, so switching between sets changes the test count shown in them.

Screenshots and videos of failed tests, and traces of retried tests, are saved in `test-results/`.

## Other tests

These are extras beyond the assignment.

| Command               | Scope                                              |
| --------------------- | -------------------------------------------------- |
| `npm test`            | Everything, including e2e                          |
| `npm run test:smoke`  | Login with invalid credentials, page loads, search |
| `npm run test:api`    | Book Store API                                     |
| `npm run test:visual` | Screenshot comparison (Chromium only)              |

The only committed screenshot baseline is for Windows. On macOS or Linux, the visual test (and therefore `npm test`) fails until you create a baseline with `npx playwright test tests/visual --update-snapshots`. CI skips the screenshot comparison.

Code checks: `npm run lint`, `npm run typecheck`, `npm run format:check`.

## Notes on demoqa

demoqa can serve its CSS and JS very slowly, so a page sometimes takes 30 seconds or more to load. The config uses long timeouts, 2 workers and retries to cope with this. A test reported as `flaky` failed once and passed on retry.

## Reports and CI

GitHub Actions runs lint, format check, type check and all tests on pushes and pull requests to `main`, and uploads the `reports/` folder as an artifact.

Allure keeps a history of the 5 most recently reported runs for its trend charts, so a local run that you never report is not in them (see `allurerc.mjs`). Rebuilding the report of the same run with `npm run report` does not add another entry. On CI the history file is carried between runs with the GitHub Actions cache.

## Structure

```
src/pages        Page objects (all extend BasePage)
src/components   Header, Footer, Modal
src/fixtures     Page object fixtures (test-fixtures.ts)
src/helpers      API and data helpers
src/utils        Constants, enums, types
src/data         Test data: json/ and images/
tests/           e2e, smoke, api, visual
scripts/         Global setup (clears old Allure results), report builder
reports/         Allure results, report and history (generated)
test-results/    Traces, videos, screenshots (generated)
```
