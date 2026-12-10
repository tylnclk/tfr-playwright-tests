# TFR Playwright Tests

E2E tests for the TFR Dispatch restaurant panel, written with Playwright and Page Object Model. The tests run locally and in GitHub Actions.

## What is covered

- **Login:** a valid user logs in and is shown as "Restaurant". The login form keeps Sign In disabled until the terms checkbox is checked, and shows "This field is required" for empty username and password fields.
- **Order search:** on the Home page, the order `interview-hello-world` is found by delivery date (2026-12-12) and order name. A search with a non-existent order name, or a date range that does not include the order, shows no orders.

## Tech stack

- Playwright Test (JavaScript)
- Page Object Model
- GitHub Actions
- Node.js 24

## Project structure

```
fixtures/                         Playwright fixtures that provide the page objects
pages/                            Page objects (LoginPage, HomePage)
tests/                            Test files (login, order search)
test-data/                        Test data kept out of the page objects
test-cases/                       Test cases (Excel)
.github/workflows/playwright.yml  CI pipeline
playwright.config.js              Playwright configuration
```

## Setup

### Prerequisites

- Node.js 24 or later
- The test user credentials provided with the assignment

### Install

```bash
git clone <repository-url>
cd tfr-playwright-tests
npm ci
npx playwright install chromium
```

### Environment variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable       | Description                                         |
| -------------- | --------------------------------------------------- |
| `BASE_URL`     | Dev environment URL (already set in `.env.example`) |
| `TFR_USERNAME` | Test user name from the assignment                  |
| `TFR_PASSWORD` | Test user password from the assignment              |

`.env` is ignored by git. Credentials are never stored in the repository.

### Dev environment access (Cloudflare Access)

The dev environment is protected by Cloudflare Access (email one-time code). Before running the tests locally, save an authenticated session once:

```bash
npx playwright codegen --save-storage=.auth/cloudflare.json https://dev.tfroperations.com/panel/login
```

Log in through the Cloudflare screen in the browser that opens, then close the browser. The session is saved to `.auth/cloudflare.json` (ignored by git) and the tests use it automatically. Log in only through the Cloudflare screen, not to TFR Dispatch: the tests expect to start logged out (`TC-L08`, `TC-L09`).

## Running tests

Run all tests:

```bash
npx playwright test
```

Run a single test file:

```bash
npx playwright test tests/login.spec.js
```

Run with a visible browser:

```bash
npx playwright test --headed
```

Open the HTML report of the last run:

```bash
npx playwright show-report
```

## CI

The GitHub Actions workflow (`.github/workflows/playwright.yml`) runs on every push and pull request. It installs the dependencies and Chromium, then runs all tests. If a test fails, the workflow fails.

Test results are available in the workflow run:

- The test output is shown in the **Run Playwright tests** step log.
- Failed tests are listed on the **Summary** page of the workflow run: "Playwright Run Summary" names all failed tests, and the error details are shown as annotations. GitHub shows only the first 10 error annotations, so when many tests fail, the remaining details are in the step log and the HTML report.
- Two artifacts are uploaded after every run, even when tests fail:
    - `playwright-report`: the HTML report
    - `test-results`: failure screenshots, traces, videos and `junit.xml`

The workflow reads these settings from the repository:

| Name           | Type     | Description         |
| -------------- | -------- | ------------------- |
| `BASE_URL`     | Variable | Dev environment URL |
| `TFR_USERNAME` | Secret   | Test user name      |
| `TFR_PASSWORD` | Secret   | Test user password  |

## Test cases

Test cases for login and order search are in `test-cases/test-cases-for-TFR.xlsx` (IDs: `TC-L` = login, `TC-S` = order search).

Automated with Playwright:

- `TC-L01`, `TC-L02`, `TC-L03`, `TC-L05`, `TC-L06`, `TC-L08`, `TC-L09`: `tests/login.spec.js`
- `TC-S01`, `TC-S02`, `TC-S03`: `tests/order-search.spec.js`

The other cases are manual. `TC-L04` and `TC-L07` send a failed login, so they are not automated (see *Known limitations*).

## Design notes

- Page objects are provided to the tests through Playwright fixtures (`fixtures/pageFixtures.js`), so tests do not create them.
- The required-field checks use one data-driven test. The cases are in `test-data/loginValidation.js`, so a new case needs only a new data row.
- Negative login tests use placeholder values instead of real credentials, so they do not send a failed login for the test account.
- Tests that expect no orders first show the order, then change the search or the dates, and wait for "No data available". While the table is loading, the counter already shows "Showing 0 / 0", so checking only the counter could pass before the search finishes.

## Known limitations

- **CI runs fail on the dev environment.** The dev environment is protected by Cloudflare Access, which the GitHub-hosted runner cannot pass. The workflow itself works (dependencies install, tests run, reports and artifacts are uploaded, and the run fails when tests fail), but the tests need a Cloudflare service token to pass in CI. Locally they pass with a saved session (see *Dev environment access*). Because each test waits for its timeout on the Cloudflare screen and is retried twice, a CI run takes about 15 minutes.
- **Repeated failed logins block login.** After repeated failed logins, the dev environment shows "Too many failed login attempts. Please try again later." and blocks login for a while. For this reason, the cases that send a failed login (`TC-L04`, `TC-L07`) are manual. It is not known whether the lock is per account or per IP.
