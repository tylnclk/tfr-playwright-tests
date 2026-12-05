# TFR Playwright Tests

E2E tests for the TFR Dispatch restaurant panel, written with Playwright and Page Object Model. The tests run locally and in GitHub Actions.

## What is covered

- **Login:** a valid user logs in and is shown as "Restaurant".
- **Order search:** on the Home page, the order `interview-hello-world` is found by delivery date (2026-12-12) and order name.

## Tech stack

- Playwright Test (JavaScript)
- Page Object Model
- GitHub Actions
- Node.js 20

## Project structure

```
pages/                            Page objects (LoginPage, HomePage)
tests/                            Test files (login, order search)
test-data/                        Test data kept out of the page objects
test-cases/                       Test cases (Excel)
.github/workflows/playwright.yml  CI pipeline
playwright.config.js              Playwright configuration
```

## Setup

### Prerequisites

- Node.js 20 or later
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

Log in through the Cloudflare screen in the browser that opens, then close the browser. The session is saved to `.auth/cloudflare.json` (ignored by git) and the tests use it automatically.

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

Manual test cases for login and order search are in `test-cases/test-cases-for-TFR.xlsx` (IDs: `TC-L` = login, `TC-S` = order search).

Two of them are automated with Playwright:

- `TC-L01`: `tests/login.spec.js`
- `TC-S01`: `tests/order-search.spec.js`

The other cases are manual.

## Design notes

- Page objects are created directly in each test. Fixtures were not used because, with two tests, the setup is only two lines.

## Known limitations

- **CI runs fail on the dev environment.** The dev environment is protected by Cloudflare Access, which the GitHub-hosted runner cannot pass. The workflow itself works (dependencies install, tests run, reports and artifacts are uploaded, and the run fails when tests fail), but the tests need a Cloudflare service token to pass in CI. Locally they pass with a saved session (see *Dev environment access*).