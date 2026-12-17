# E-commerce Playwright Automation

A TypeScript Playwright test suite covering SauceDemo e-commerce flows,
browser interaction examples, and DummyJSON product API requests. The project
uses Playwright Test, reusable page-object factories, custom fixtures, runtime
API response validators, and an HTML report.

## Prerequisites

- Node.js 20 or newer (`@playwright/test` requires Node.js `>=20`)
- npm
- Google Chrome, because `playwright.config.ts` uses the `chrome` channel

## Installation

```powershell
npm ci
npx playwright install chrome
```

Use `npm install` instead of `npm ci` only when intentionally updating the
dependency manifest or lock file.

## Environment Configuration

The Playwright configuration loads `.env` through `dotenv/config` and requires
`API_BASE_URL`. Copy the example file and keep the default DummyJSON endpoint:

```powershell
Copy-Item .env.example .env
```

The example configuration is:

```env
API_BASE_URL=https://dummyjson.com
```

The API request fixture uses this URL as its base URL. Browser tests navigate to
their demo sites with absolute URLs, so they do not use `API_BASE_URL`.

If `API_BASE_URL` is missing, Playwright configuration throws an error before
tests run.

## Running the Tests

The package scripts provide the common commands:

```powershell
npm test
npm run test:headed
npm run test:debug
npm run test:report
npm run format
```

The `npm test` script runs the complete suite. For additional Playwright options,
use `npx playwright test` or pass arguments through npm:

```powershell
npx playwright test --project=chromium
npx playwright test tests/login.spec.ts
npx playwright test --grep "Login"
npx playwright test --ui
npx playwright test --debug

npm test -- --project=chromium --grep "Products API"
```

The configuration defines one project named `chromium`. It uses the Chrome
channel and Desktop Chrome device settings.

## Test Coverage

| Area               | Test file                        | Coverage                                                                                     |
| ------------------ | -------------------------------- | -------------------------------------------------------------------------------------------- |
| Homepage           | `tests/homepage.spec.ts`         | SauceDemo title, username/password inputs, and login button                                  |
| Authentication     | `tests/login.spec.ts`            | Successful login and invalid-login error handling                                            |
| Inventory          | `tests/inventory.spec.ts`        | Product count, cart add/remove, and price/name sorting                                       |
| Products API       | `tests/api/products.api.spec.ts` | GET all/by ID/search, POST, PUT, PATCH, DELETE, invalid-data behavior, and JSON content type |
| JavaScript dialogs | `tests/dialogs.spec.ts`          | Alert, confirm accept/dismiss, and prompt handling                                           |
| Frames             | `tests/frames.spec.ts`           | Heading verification inside a DemoQA frame                                                   |
| File upload        | `tests/file-upload.spec.ts`      | Upload `test-data/sample.txt` and verify the result                                          |
| File download      | `tests/file-download.spec.ts`    | Download the first file and save it under `test-results/`                                    |
| Keyboard           | `tests/keyboard.spec.ts`         | Character keys, Escape, and text entry                                                       |
| Mouse              | `tests/mouse.spec.ts`            | Hover and double-click interactions                                                          |
| Windows            | `tests/windows.spec.ts`          | New browser-context tab and popup window handling                                            |
| Utilities          | `tests/utils.spec.ts`            | Unique email and username generation                                                         |

The API suite uses the `request` fixture supplied by Playwright. The
`createProductsApi` helper sends requests to `/products`, `/products/search`,
and `/products/add`, while runtime type guards validate list and product
response shapes.

## Demo Sites and Test Data

- [SauceDemo](https://www.saucedemo.com/) is used by homepage, login, and
  inventory tests.
- [The Internet](https://the-internet.herokuapp.com/) is used by dialogs,
  download, upload, keyboard, hover, and window tests.
- [DemoQA](https://demoqa.com/) is used by frame and double-click tests.
- [DummyJSON](https://dummyjson.com/) is the API endpoint configured through
  `API_BASE_URL`.

SauceDemo credentials are defined in `utils/test-data.ts`:

| User          | Username        | Password         |
| ------------- | --------------- | ---------------- |
| Standard user | `standard_user` | `secret_sauce`   |
| Invalid user  | `invalid_user`  | `wrong_password` |

The upload test uses `test-data/sample.txt`. API product payloads, IDs,
search keywords, and invalid payload examples are also stored in
`utils/test-data.ts`.

## Project Structure

```text
.
|-- .github/
|   `-- workflows/
|       `-- playwright.yml       GitHub Actions workflow
|-- api/
|   `-- products.api.ts          Product API request helpers
|-- fixtures/
|   `-- test-fixtures.ts         Custom login and inventory fixtures
|-- pages/
|   |-- dialogs.page.ts
|   |-- file-download.page.ts
|   |-- file-upload.page.ts
|   |-- frames.page.ts
|   |-- inventory.page.ts
|   |-- keyboard.page.ts
|   |-- login.page.ts
|   |-- mouse.page.ts
|   `-- windows.page.ts
|-- test-data/
|   `-- sample.txt               File used by the upload test
|-- tests/
|   |-- api/
|   |   `-- products.api.spec.ts
|   |-- dialogs.spec.ts
|   |-- file-download.spec.ts
|   |-- file-upload.spec.ts
|   |-- frames.spec.ts
|   |-- homepage.spec.ts
|   |-- inventory.spec.ts
|   |-- keyboard.spec.ts
|   |-- login.spec.ts
|   |-- mouse.spec.ts
|   |-- utils.spec.ts
|   `-- windows.spec.ts
|-- types/
|   `-- product.types.ts         Product and API payload interfaces
|-- utils/
|   |-- api-validators.ts        Runtime response type guards
|   |-- helpers.ts               Unique email/username generators
|   `-- test-data.ts             Shared test data
|-- .env.example                 Example API base URL
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.ts
`-- README.md
```

Generated directories such as `node_modules/`, `test-results/`, and
`playwright-report/` are excluded from Git by `.gitignore`.

## Architecture

- `tests/*.spec.ts` contains browser test scenarios.
- `tests/api/*.spec.ts` contains API tests.
- `pages/*.page.ts` defines reusable page-object factories and locators.
- `api/products.api.ts` groups product API operations.
- `types/product.types.ts` defines API request and response interfaces.
- `utils/api-validators.ts` validates unknown API response bodies before
  assertions access their fields.
- `fixtures/test-fixtures.ts` extends Playwright with `loginPage`,
  `inventoryPage`, and `loggedInInventoryPage`.
- `utils/test-data.ts` stores credentials and product API test data.
- `utils/helpers.ts` generates unique test emails and usernames.
- `test-data/sample.txt` provides the local upload fixture.

## Configuration

`playwright.config.ts`:

- Loads `.env` with `dotenv/config`
- Requires `API_BASE_URL`
- Loads tests from `tests/`
- Runs serially with `workers: 1`
- Disables full parallel execution
- Uses the `chrome` browser channel with Desktop Chrome device settings
- Runs headlessly by default
- Uses the HTML reporter
- Retains traces on the first retry
- Sets `baseURL` to `API_BASE_URL` for API request calls
- Defines a single project named `chromium`

The configuration is intentionally serial and uses one worker.

## Reports and Artifacts

The HTML report is written to `playwright-report/`:

```powershell
npm run test:report
```

Playwright writes failed-test artifacts and traces to `test-results/`.
`file-download.spec.ts` also saves the downloaded file to
`test-results/<suggested-filename>`.

## Continuous Integration

`.github/workflows/playwright.yml` runs on pushes and pull requests targeting
`main` or `master`. It:

1. Checks out the repository
2. Sets up the latest LTS Node.js release
3. Runs `npm ci`
4. Runs `npx playwright install --with-deps`
5. Runs `npx playwright test`
6. Uploads `playwright-report/` as a workflow artifact

The workflow currently does not set `API_BASE_URL`. Because the Playwright
configuration requires that variable, CI must provide it through the workflow
environment or a repository secret before the tests can run.
