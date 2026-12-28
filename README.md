# Demoblaze-Playwright-Automation Framework

A modular, scalable end-to-end (E2E) test automation framework built with **[Playwright](https://playwright.dev/)** and JavaScript, targeting **[Demoblaze](https://demoblaze.com/)**. It follows the **Page Object Model (POM)** design pattern, supports **Data-Driven Testing (DDT)**, **multi-environment configuration**, **GitHub Actions CI/CD**, and **Playwright Test Agents / MCP** integration in VS Code.

---

## Table of Contents

- [Tech Stack & Dependencies](#tech-stack--dependencies)
- [Project Architecture](#project-architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Environment Configuration](#environment-configuration)
- [Running Tests](#running-tests)
- [Test Suites Overview](#test-suites-overview)
- [Page Object Model & Components](#page-object-model--components)
- [Playwright Test Agents & MCP Integration](#playwright-test-agents--mcp-integration)
- [CI/CD Pipeline (GitHub Actions)](#cicd-pipeline-github-actions)
- [Reporting & Debugging](#reporting--debugging)
- [Framework Notes](#framework-notes)

---

## Tech Stack & Dependencies

| Tool / Package | Version | Purpose |
| :--- | :--- | :--- |
| `@playwright/test` | `^1.61.1` | Core browser automation & test runner |
| `@faker-js/faker` | `^10.6.0` | Dynamic test data generation (usernames, passwords) |
| `dotenv` | `^18.0.9` | Environment-specific `.env` loading |
| `@types/node` | `^26.1.1` | Node.js TypeScript type definitions for IDE support |

---

## Project Architecture

```text
├── .github/
│   ├── agents/                     # Playwright AI Test Agents (Planner, Generator, Healer)
│   └── workflows/
│       ├── playwright.yml          # CI pipeline for running Playwright tests
│       └── copilot-setup-steps.yml # Copilot environment setup workflow
├── .vscode/
│   └── mcp.json                    # Playwright Test MCP server configuration
├── Component/
│   └── navbar.js                   # Shared navigation bar component
├── env/
│   ├── .env.dev                    # Dev environment variables
│   └── .env.QA                     # QA environment variables
├── fixture/
│   └── Register.js                 # Custom test fixtures (placeholder)
├── Pages/
│   ├── BasePage.js                 # Base Page Object with shared page & load helpers
│   ├── HomePage.js                 # Demoblaze home page actions
│   ├── LoginPage.js                # Login modal & alert handling
│   ├── SignUp.js                   # User registration modal
│   ├── ProductPage.js              # Product catalog selection
│   ├── ProductDetailPage.js        # Product detail view & Add to Cart action
│   └── cartPage.js                 # Cart review, order placement & checkout form
├── specs/
│   ├── README.md                   # Test plans directory documentation
│   └── add-item-to-cart.plan.md    # Test plan specification
├── TestData/
│   └── loginData.json              # External JSON data for data-driven login tests
├── tests/
│   ├── EnvTest.spec.js             # Environment config verification test
│   ├── Tc001_Register.spec.js      # User registration test using Faker
│   ├── Tc002_LoginDDT.spec.js      # Data-driven login test suite
│   └── Tc003_E2ETesting.spec.js    # Full end-to-end purchase journey
├── utils/
│   └── ReadConfigUtil.js           # Environment variable loader & validator
├── package.json
└── playwright.config.js            # Playwright global configuration & browser projects
```

---

## Prerequisites

- **Node.js** (LTS version recommended)
- **npm** (comes bundled with Node.js)
- **Git**

---

## Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "playwrightAutomationbVS codeExtention - Copy"
   ```

2. **Install Node dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers and system dependencies:**
   ```bash
   npx playwright install --with-deps
   ```

---

## Environment Configuration

Environment variables are managed via `dotenv` in `utils/ReadConfigUtil.js` (`configReader`), which loads `./env/.env.${process.env.ENV}`.

Available environment files in `env/`:
- `env/.env.dev`
- `env/.env.QA`

Each `.env.<ENV>` file defines:
```env
URL=https://www.dev.example.com/
USERNAME=devusername
PASSWORD=devpassword
```

`configReader` validates that `URL`, `USERNAME`, and `PASSWORD` are present and throws an error if any variable is missing.

### Running with a specific environment

**Windows (PowerShell):**
```powershell
$env:ENV="dev"; npx playwright test tests/EnvTest.spec.js
$env:ENV="QA"; npx playwright test tests/EnvTest.spec.js
```

**macOS / Linux (Bash):**
```bash
ENV=dev npx playwright test tests/EnvTest.spec.js
ENV=QA npx playwright test tests/EnvTest.spec.js
```

---

## Running Tests

> Note: `package.json` does not currently define custom npm scripts, so tests are executed directly with `npx playwright test`.

- **Run all tests across all configured browsers (`chromium`, `firefox`, `webkit`):**
  ```bash
  npx playwright test
  ```

- **Run tests in a specific browser:**
  ```bash
  npx playwright test --project=chromium
  npx playwright test --project=firefox
  npx playwright test --project=webkit
  ```

- **Run a specific test file:**
  ```bash
  npx playwright test tests/Tc003_E2ETesting.spec.js
  ```

- **Run in headed mode (visible browser):**
  ```bash
  npx playwright test --headed
  ```

- **Run with Playwright UI Mode (interactive time-travel debugging):**
  ```bash
  npx playwright test --ui
  ```

- **Run in debug mode (Playwright Inspector):**
  ```bash
  npx playwright test --debug
  ```

---

## Test Suites Overview

| Spec File | Description | Key Features |
| :--- | :--- | :--- |
| `tests/Tc001_Register.spec.js` | User registration flow on Demoblaze | Generates unique usernames and passwords dynamically using `@faker-js/faker` |
| `tests/Tc002_LoginDDT.spec.js` | Data-driven login tests | Iterates over user records in `TestData/loginData.json`, verifies login and logs out |
| `tests/Tc003_E2ETesting.spec.js` | Comprehensive E2E purchase flow | Logs in, selects `Samsung galaxy s6`, adds to cart (handling browser `dialog` alerts), navigates to cart, fills checkout details, submits purchase, and captures the confirmation modal receipt |
| `tests/EnvTest.spec.js` | Environment configuration check | Verifies `configReader.url`, `configReader.user`, and `configReader.password` for the active `ENV` |

---

## Page Object Model & Components

- **`Pages/BasePage.js`**: Parent class providing `waitForPageLoad()` (`networkidle`) and shared page/header initialization.
- **`Component/navbar.js`**: Encapsulates top navigation bar locators and actions (`Home`, `Contact`, `About us`, `Cart`, `Log in`, `Sign up`, `Welcome <user>` verification, and `Log out`).
- **`Pages/HomePage.js`**: Navigates to `baseURL` (`https://demoblaze.com/`) and opens Login/Sign Up modals.
- **`Pages/SignUp.js`**: Handles user registration form inputs and submission.
- **`Pages/LoginPage.js`**: Handles login form inputs, submission, and failure alert dialogs (`Wrong password` / `User does not exist`).
- **`Pages/ProductPage.js`**: Handles product selection from the catalog (e.g., `Samsung galaxy s6`).
- **`Pages/ProductDetailPage.js`**: Handles adding the selected product to the cart.
- **`Pages/cartPage.js`**: Handles cart item verification, `Place Order` modal opening, customer/payment form filling, and order submission.

---

## Playwright Test Agents & MCP Integration

This repository includes configuration for **Playwright Test MCP** and **Playwright AI Test Agents**:

- **MCP Server (`.vscode/mcp.json`)**:
  Configured to launch Playwright's test MCP server via:
  ```json
  "command": "npx",
  "args": ["playwright", "run-test-mcp-server"]
  ```
- **Test Agents (`.github/agents/`)**:
  - `playwright-test-planner.agent.md` — Plans test scenarios (stored in `specs/`).
  - `playwright-test-generator.agent.md` — Generates Playwright test files from plans.
  - `playwright-test-healer.agent.md` — Diagnoses and repairs failing tests.

---

## CI/CD Pipeline (GitHub Actions)

The workflow in `.github/workflows/playwright.yml` runs automatically on pushes and pull requests to `main` and `master`:

1. Checks out the repository (`actions/checkout@v4`).
2. Sets up Node.js LTS (`actions/setup-node@v4`).
3. Installs dependencies with `npm ci`.
4. Installs Playwright browsers with `npx playwright install --with-deps`.
5. Executes `npx playwright test`.
6. Uploads `playwright-report/` as a build artifact with a 30-day retention period.

In `playwright.config.js`, CI mode (`process.env.CI`) automatically enables:
- `forbidOnly: true` (prevents accidental `test.only` commits)
- `retries: 2`
- `workers: 1`

---

## Reporting & Debugging

- **HTML Report:** Configured as the default reporter (`reporter: 'html'`). View the latest report with:
  ```bash
  npx playwright show-report
  ```
- **Trace Viewer:** `trace: 'on'` is enabled in `playwright.config.js`, recording full DOM snapshots, network requests, and console logs for every test run.
- **Browser Launch Options:** Chromium is configured with `--disable-features=PasswordLeakDetection` to suppress browser password-leak popups during automated login flows.

---

## Framework Notes

- **Environment Variable Requirement:** Tests that import `utils/ReadConfigUtil.js` (such as `tests/EnvTest.spec.js`) require `ENV` to be set (e.g., `ENV=dev` or `ENV=QA`) so `dotenv` can resolve `./env/.env.${process.env.ENV}`.
- **Fixture Placeholder:** `fixture/Register.js` is currently an empty placeholder ready for custom Playwright `test.extend(...)` fixtures.
