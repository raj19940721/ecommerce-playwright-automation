# E-Commerce Playwright Automation Framework

A scalable E-Commerce test automation framework built using **Playwright, TypeScript, and Node.js**. This project demonstrates end-to-end UI automation, REST API testing, Page Object Model, reusable fixtures, authentication, cross-browser testing, and CI/CD integration using GitHub Actions.

## 🚀 Project Overview

This framework automates key E-Commerce application scenarios using [SauceDemo](https://www.saucedemo.com/) for UI testing and [DummyJSON](https://dummyjson.com/) for API testing.

The framework follows reusable design patterns and best practices to improve maintainability, scalability, reliability, and test execution efficiency.

### Key Highlights

- End-to-end UI automation using Playwright.
- REST API testing using Playwright APIRequestContext.
- Page Object Model (POM) architecture.
- Reusable custom fixtures.
- Data-driven testing.
- Dynamic test data generation.
- API response validation and TypeScript type safety.
- Authentication and storage state management.
- Network mocking and request interception.
- Cross-browser testing with Chromium, Firefox, and WebKit.
- Parallel test execution and retry mechanisms.
- Screenshots, videos, traces, and HTML reporting.
- GitHub Actions CI/CD integration.

## 🛠️ Tech Stack

| Technology     | Purpose                         |
| -------------- | ------------------------------- |
| Playwright     | UI and API automation           |
| TypeScript     | Strongly typed test development |
| Node.js        | Runtime environment             |
| npm            | Package management              |
| Prettier       | Code formatting                 |
| Git & GitHub   | Version control                 |
| GitHub Actions | CI/CD automation                |
| SauceDemo      | UI test application             |
| DummyJSON      | REST API test application       |

## 📁 Project Structure

```text
ecommerce-playwright-automation/
│
├── .github/
│   └── workflows/
│       ├── playwright.yml
│       └── cross-browser.yml
│
├── api/
│   └── products.api.ts
│
├── fixtures/
│   ├── test-fixtures.ts
│   └── api-fixtures.ts
│
├── pages/
│   ├── dialogs.page.ts
│   ├── file-download.page.ts
│   ├── file-upload.page.ts
│   ├── frames.page.ts
│   ├── inventory.page.ts
│   ├── keyboard.page.ts
│   ├── login.page.ts
│   ├── mouse.page.ts
│   └── windows.page.ts
│
├── playwright/
│   └── .auth/
│
├── test-data/
│
├── tests/
│   ├── api/
│   │   └── products.api.spec.ts
│   ├── auth/
│   │   ├── auth.setup.ts
│   │   └── problem-user.setup.ts
│   ├── authenticated/
│   │   ├── inventory-auth.spec.ts
│   │   └── problem-user.spec.ts
│   ├── data-driven/
│   │   ├── login-data.spec.ts
│   │   └── products-data.spec.ts
│   ├── debugging/
│   │   ├── evidence.spec.ts
│   │   └── retry-demo.spec.ts
│   ├── network/
│   │   └── mock-products.spec.ts
│   └── other UI test specifications
│
├── types/
│   └── product.types.ts
│
├── utils/
│   ├── api-validators.ts
│   ├── data-factory.ts
│   ├── helpers.ts
│   └── test-data.ts
│
├── .env.example
├── .gitignore
├── package.json
├── playwright.config.ts
└── README.md
```

## 🏗️ Framework Architecture

The framework is organized into reusable layers:

1. **Test Layer:** Contains UI, API, authentication, data-driven, debugging, and network tests.
2. **Page Object Layer:** Encapsulates page locators and reusable UI actions.
3. **API Layer:** Contains reusable API methods for product operations.
4. **Fixture Layer:** Provides reusable page objects, authenticated sessions, and API request contexts.
5. **Utility Layer:** Handles test data, helper functions, and API response validation.
6. **Configuration Layer:** Manages environment URLs, browser projects, retries, workers, and reporting.
7. **CI/CD Layer:** Executes automated tests through GitHub Actions.

## 🧪 Testing Coverage

### 1. UI Automation

- Login and authentication.
- Product listing and sorting.
- Product selection and cart operations.
- Mouse and keyboard interactions.
- Dialogs and browser windows.
- Frames.
- File upload and download.
- Assertions and element validations.

### 2. API Automation

Using DummyJSON REST APIs:

- GET all products.
- GET product by ID.
- GET invalid product ID.
- Search products.
- POST create product.
- PUT update product.
- PATCH partial update.
- DELETE product.
- Invalid payload behavior.
- API response content-type validation.

### 3. Authentication

- Login using standard test credentials.
- Save authentication state.
- Reuse storage state across authenticated tests.
- Test using multiple SauceDemo user personas.

### 4. Data-Driven Testing

- Maintain reusable test data.
- Execute multiple scenarios using data-driven tests.
- Generate dynamic test data.
- Reduce duplication across test cases.

### 5. Network Testing

- Intercept network requests.
- Mock product API responses.
- Validate application behavior using mocked data.

### 6. Debugging and Reporting

- Screenshot capture.
- Video recording on test failures.
- Playwright trace collection.
- HTML test reports.
- Retry configuration for CI execution.

## 🌐 Cross-Browser Testing

The framework supports:

- Chromium
- Firefox
- WebKit

Cross-browser execution is configured through separate Playwright projects and a GitHub Actions matrix workflow.

## ⚙️ Environment Configuration

Create a local `.env` file in the project root.

```env
TEST_ENV=qa

API_BASE_URL_DEV=https://dummyjson.com
API_BASE_URL_QA=https://dummyjson.com

UI_BASE_URL_DEV=https://www.saucedemo.com
UI_BASE_URL_QA=https://www.saucedemo.com
```

The `.env` file is excluded from version control.

Use `.env.example` as the template for environment configuration.

## 💻 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
```

### Navigate to the project

```bash
cd ecommerce-playwright-automation
```

### Install dependencies

```bash
npm install
```

### Install Playwright browsers

```bash
npx playwright install
```

Create your `.env` file using the configuration above.

## ▶️ Running Tests

### Run all tests

```bash
npx playwright test
```

### Run Chromium tests

```bash
npx playwright test --project=chromium
```

### Run Firefox tests

```bash
npx playwright test --project=firefox
```

### Run WebKit tests

```bash
npx playwright test --project=webkit
```

### Run API tests

```bash
npx playwright test --project=chromium --grep "Products API Tests"
```

### Run tests in headed mode

```bash
npx playwright test --headed
```

### Run tests in debug mode

```bash
npx playwright test --debug
```

### Run TypeScript validation

```bash
npx tsc --noEmit
```

### View HTML report

```bash
npx playwright show-report
```

## 🔄 CI/CD Integration

GitHub Actions is integrated to automate test execution.

### Workflow 1: Playwright CI

- Executes Chromium tests.
- Runs authenticated test scenarios.
- Runs problem-user scenarios.
- Generates HTML reports.
- Uploads test reports and test-result artifacts.

### Workflow 2: Cross-Browser CI

- Runs Chromium, Firefox, and WebKit tests.
- Uses a browser matrix.
- Executes tests on GitHub-hosted runners.
- Uploads test reports and execution artifacts.

Workflows are maintained under:

```text
.github/workflows/
```

## 📊 Latest Test Execution

**Latest local Chromium regression result:**

| Metric                |       Result |
| --------------------- | -----------: |
| Total tests           |           46 |
| Passed                |           46 |
| Failed                |            0 |
| Workers               |            2 |
| Execution time        | 47.3 seconds |
| TypeScript validation |       Passed |

API test execution:

| Metric    | Result |
| --------- | -----: |
| API tests |     10 |
| Passed    |     10 |
| Failed    |      0 |

_Results reflect the latest recorded local execution. Actual results may vary with subsequent code changes._

## 🎯 Best Practices Implemented

- Page Object Model for reusable page interactions.
- Custom fixtures for dependency management.
- Separate UI and API base URLs.
- Environment-based configuration.
- TypeScript interfaces and type-safe API validation.
- Reusable API service methods.
- Data-driven test scenarios.
- Authentication state reuse.
- Parallel execution.
- Failure evidence and reporting.
- Automated CI/CD execution.

## 🔮 Future Enhancements

- Expand API coverage for additional resources.
- Add visual regression testing.
- Integrate test execution notifications.
- Add accessibility automation.
- Introduce test tagging and selective execution.
- Integrate test reporting dashboards.

## 👨‍💻 Author

**Senior Frontend Engineer | Playwright | TypeScript | React.js | Next.js**

This project demonstrates practical experience in building maintainable test automation frameworks using modern TypeScript-based automation tools.

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.
