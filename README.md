# Playwright SauceDemo — QA Automation Portfolio

Playwright + TypeScript test automation for [SauceDemo](https://www.saucedemo.com), built with a lightweight Page Object Model and GitHub Actions CI.

## Coverage (11 tests)

| Area | Tests |
|---|---|
| Auth | valid login, wrong password, locked-out user |
| Inventory | sort price low→high, sort name Z→A, cart badge |
| Cart & checkout | remove item, complete checkout, missing-first-name validation |
| API | GET user (200), POST resource (201) via JSONPlaceholder |

## Run locally

```bash
npm install
npx playwright install chromium firefox
npm test
npm run report
```

## Structure

- `pages/` — login, inventory, cart, checkout page objects
- `tests/` — auth, inventory, cart-checkout, API specs
- `.github/workflows/playwright.yml` — CI on push/PR, HTML report artifact

SauceDemo credentials used here (`standard_user`) are the site's public demo account.
