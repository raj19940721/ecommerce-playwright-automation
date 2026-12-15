# E-commerce Playwright Automation

A Playwright end-to-end test suite for verifying the SauceDemo storefront and example Playwright behavior.

## Prerequisites

- Node.js 18 or newer
- npm
- Google Chrome

## Setup

Install the project dependencies:

```powershell
npm install
```

Install the Playwright browser dependencies if Chrome is not already available:

```powershell
npx playwright install chrome
```

## Running Tests

Run the complete test suite:

```powershell
npx playwright test
```

Run tests in Chromium:

```powershell
npx playwright test --project=chromium
```

Run a specific test file:

```powershell
npx playwright test tests/login.spec.ts --project=chromium
```

Run tests in headed mode:

```powershell
npx playwright test --headed --project=chromium
```

## Test Coverage

- Homepage elements and page title
- Successful login with valid credentials
- Invalid login error handling
- Inventory product visibility and cart actions
- Inventory sorting by price and product name
- Playwright documentation page smoke tests
- File uploads and downloads
- Dialogs, frames, keyboard, mouse, and window interactions

## Reports and Traces

The HTML report is generated in `playwright-report/`.

Open the report after a test run:

```powershell
npx playwright show-report
```

Failed test retries capture traces. Test artifacts are stored in `test-results/`.

## Project Structure

```text
.
|-- fixtures/
|   `-- test-fixtures.ts
|-- pages/
|   `-- *.page.ts
|-- tests/
|   `-- *.spec.ts
|-- utils/
|   |-- helpers.ts
|   `-- test-data.ts
|-- playwright.config.ts
|-- package.json
`-- README.md
```

## Configuration

The Playwright configuration in `playwright.config.ts`:

- Uses the `Chrome` browser channel
- Runs tests in headless mode
- Runs with one worker
- Captures traces on the first retry
- Uses the HTML reporter
- Includes a `chromium` project

## Test Site

Most application tests use [SauceDemo](https://www.saucedemo.com/) with the credentials:

- Username: `standard_user`
- Password: `secret_sauce`
