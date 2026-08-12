# Web UI Automation - Kredibel

## Overview

This project is an end-to-end UI Automation testing project built using Playwright with TypeScript.

Target Website:
https://www.kredibel.com

The project follows the Page Object Model (POM) design pattern to improve maintainability, readability, and scalability.

---

## Tech Stack

- Playwright
- TypeScript
- Node.js
- HTML Reporter

---

## Project Structure

```
playwright-kredibel
│
├── fixtures
│   └── test-data.ts
│
├── pages
│   └── HomePage.ts
│
├── tests
│   ├── homepage.spec.ts
│   ├── account-search.spec.ts
│   └── phone-search.spec.ts
│
├── reports
│
├── playwright.config.ts
│
└── package.json
```

---

## Test Scenarios

### Homepage

- Homepage loads successfully

### Account Search

- Search valid account number
- Search invalid account number

### Phone Search

- Search valid phone number
- Search invalid phone number

---

## Design Pattern

This project uses:

- Page Object Model (POM)
- Test Data Separation
- Reusable Locators
- Clean Test Structure

---

## Execution

Install dependencies

```
npm install
```

Run all tests

```
npx playwright test
```

Run specific test

```
npx playwright test tests/homepage.spec.ts
```

Open report

```
npx playwright show-report
```

---

## Notes

The target website is protected by Cloudflare.

Some search scenarios may occasionally trigger anti-bot verification during automated execution.

The automation script has been designed to validate the user flow while keeping the implementation maintainable.