# SauceDemo Playwright + TypeScript reusable framework

## Setup

```bash
npm install
npx playwright install chromium
```

## Run tests

```bash
npm test
npm run test:headed
npm run test:login
npm run test:products
npm run report
```

The first full run executes `tests/auth.setup.ts` to create `playwright/.auth/state.json`. Product tests reuse that saved state. Login tests explicitly clear storage state so they can test both successful and unsuccessful logins.

## Notes

- The demo credentials are `standard_user` / `secret_sauce`.
- The generated authentication state is ignored by Git because it may contain session data.
- `SearchComponent.ts` is an example reusable search component for apps that expose a search field. SauceDemo's inventory page does not have a search box, so it is not used by the SauceDemo tests.
- The framework uses auto-waiting Playwright locators and assertions; avoid fixed `waitForTimeout` calls unless there is a specific reason.
