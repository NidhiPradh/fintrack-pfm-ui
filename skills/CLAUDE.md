# CLAUDE.md – FinTrack PFM UI

Guidance for Claude (and developers) working in this repository.

## 1. Project summary
Angular 21 frontend for **FinTrack.API** (ASP.NET Core .NET 8 + PostgreSQL, raw SQL, JWT auth).
Users manage accounts, categories, transactions, transfers, budgets, savings goals and recurring schedules.

| Item | Value |
|---|---|
| Framework | Angular 21, **NgModule-based** (`standalone: false` on every component/directive/pipe) |
| Change detection | Zone-based (`provideZoneChangeDetection` in `AppModule`) |
| UI | Bootstrap 5.3 CSS + Bootstrap Icons (no Bootstrap JS; modals/toggles are Angular-driven) |
| Forms | Reactive forms (`FormBuilder.nonNullable`) |
| HTTP | `HttpClient` + class-based interceptors (`withInterceptorsFromDi`) |
| Locale / currency | `en-IN`, INR |
| Styles | SCSS |

## 2. Commands
```bash
npm install
npm start                                   # ng serve → http://localhost:4200
npx ng build --configuration development    # quick compile check
npm run build                               # production build
npx ng g c features/<name>/<component>      # schematics default to standalone:false, scss, no spec
```
API base URL: `src/environments/environment.development.ts` (dev) and `environment.ts` (prod).
The API must allow `http://localhost:4200` in `Cors:AllowedOrigins`.

## 3. Package / file structure
```
fintrack-pfm-ui/
├── angular.json                  # Bootstrap + icons CSS registered in build styles
├── CLAUDE.md
├── src/
│   ├── environments/             # apiUrl per environment
│   ├── styles.scss               # global theme (--ft-primary, card, amount-income/expense)
│   └── app/
│       ├── app.ts                # root: <router-outlet> + <app-toast-container>
│       ├── app-module.ts         # imports Core, Shared, Layout, Routing; LOCALE_ID en-IN
│       ├── app-routing-module.ts # /auth (guest) and shell routes (auth-guarded, lazy children)
│       │
│       ├── core/                 # singletons – imported ONLY in AppModule
│       │   ├── core.module.ts            # provideHttpClient + interceptors; guards double import
│       │   ├── models/                   # request/response interfaces (API contract lives here)
│       │   │   ├── auth.model.ts  account.model.ts  category.model.ts  transaction.model.ts
│       │   │   ├── transfer.model.ts  budget.model.ts  savings-goal.model.ts
│       │   │   ├── recurring.model.ts  dashboard.model.ts  index.ts
│       │   ├── services/
│       │   │   ├── token.service.ts  api.service.ts  auth.service.ts  notification.service.ts
│       │   │   ├── account.service.ts  category.service.ts  transaction.service.ts
│       │   │   ├── transfer.service.ts  budget.service.ts  savings-goal.service.ts
│       │   │   ├── recurring.service.ts  dashboard.service.ts  index.ts
│       │   ├── interceptors/
│       │   │   ├── auth.interceptor.ts  error.interceptor.ts  index.ts (provider array)
│       │   └── guards/auth.guard.ts      # authGuard, guestGuard
│       │
│       ├── shared/               # SharedModule – reusable, stateless UI
│       │   ├── shared.module.ts          # exports Common/Forms/ReactiveForms/Router + below
│       │   ├── components/               # page-header, stat-card, modal, confirm-dialog, spinner,
│       │   │                             # empty-state, field-error, progress-bar, toast-container
│       │   ├── pipes/lookup.pipe.ts
│       │   └── utils/date.util.ts
│       │
│       ├── layout/               # LayoutModule – app shells
│       │   ├── main-layout.component.{ts,html,scss}   # sidebar + topbar + outlet
│       │   ├── auth-layout.component.ts               # centered card for login/register
│       │   └── layout.module.ts
│       │
│       └── features/             # one lazy-loaded NgModule per area
│           ├── auth/          (login, register)
│           ├── dashboard/     (dashboard)
│           ├── accounts/      (accounts, account-form)
│           ├── categories/    (categories, category-form)
│           ├── transactions/  (transactions, transaction-form)
│           ├── transfers/     (transfers, transfer-form)
│           ├── budgets/       (budgets, budget-form)
│           ├── savings-goals/ (savings-goals, goal-form)
│           └── recurring/     (recurring, recurring-form)
```

## 4. Architecture rules
1. **Layering:** Component → Service → `ApiService` → `HttpClient` → interceptors → API. Components never call `HttpClient`.
2. **Smart vs dumb:** list pages (smart) load data, own modal/confirm state, call services and show success toasts.
   `*-form` components (dumb) receive data through `@Input()` and report intent through `@Output()` (`save`, `cancel`); they never call the API.
3. **Modules:** every feature declares its own components and imports `SharedModule` + `RouterModule.forChild`. `CoreModule` is imported once.
4. **Errors:** components do NOT toast API errors. `ErrorInterceptor` does. Components only reset `loading`/`saving` flags in the `error` callback.
5. **Auth identity:** never send `userId`; the API derives it from the JWT.
6. **DI in field initializers:** use `inject()` (e.g. `private readonly fb = inject(FormBuilder)`), not constructor params, when a property initializer needs the dependency.
7. **Dates:** use `shared/utils/date.util.ts`. Timestamps are sent without a timezone (matches `timestamp without time zone`); budgets use the first day of the month (`yyyy-MM-01`).
8. **Templates:** Bootstrap utility classes only; global SCSS stays in `styles.scss`, layout-specific SCSS in `main-layout.component.scss`.

## 5. Services – who does what
| Service | Responsibility | API endpoints |
|---|---|---|
| `TokenService` | Only place that touches `localStorage`: save/read/clear access + refresh tokens, decode JWT, check expiry | – |
| `ApiService` | `HttpClient` wrapper: prefixes `environment.apiUrl`, builds query params (skips empty), unwraps `{data}` / `{items}` envelopes (`get`, `getList`, `post`, `put`, `delete`) | – |
| `AuthService` | Login, register, refresh, logout; exposes `user$` / `currentUser`; `isAuthenticated()` for guards; derives profile from JWT claims; `clearSession()` | `POST /auth/login`, `/register`, `/refresh`, `/logout` |
| `NotificationService` | Toast queue (`success/error/warning/info`, auto-dismiss) consumed by `ToastContainerComponent` | – |
| `AccountService` | Account CRUD; `getAll()` also fills `currentBalance` via `getBalance()` when the list lacks it | `GET/POST /accounts`, `PUT/DELETE /accounts/{id}`, `GET /accounts/{id}/balance` |
| `CategoryService` | List available (default + own) categories, create custom | `GET/POST /categories` |
| `TransactionService` | List with filters, create, update, delete | `GET/POST /transactions`, `PUT/DELETE /transactions/{id}` |
| `TransferService` | Transfer history and create transfer | `GET/POST /transfers` |
| `BudgetService` | List budgets for a month, create budget | `GET/POST /budgets` |
| `SavingsGoalService` | List, create, update goals/progress | `GET/POST /savings-goals`, `PUT /savings-goals/{id}` |
| `RecurringService` | List and create recurring schedules | `GET/POST /recurring-transactions` |
| `DashboardService` | Fetch dashboard summary and normalise field names into `DashboardSummary` | `GET /dashboard` |

## 6. Interceptors and guards
| Class | Responsibility |
|---|---|
| `AuthInterceptor` | Adds `Authorization: Bearer` to API requests (skips login/register/refresh). On 401: refreshes once (parallel requests wait on a `BehaviorSubject`), replays the request; if refresh fails → `clearSession()` + redirect to `/auth/login?expired=1`. Resolves `AuthService` lazily via `Injector` to avoid a circular dependency. |
| `ErrorInterceptor` | Maps failures to readable toasts (network down, ProblemDetails/validation errors, 403/404/5xx). Ignores 401. |
| `authGuard` | Allows private routes only with a valid or refreshable session; else redirects to login with `returnUrl`. |
| `guestGuard` | Redirects already-signed-in users from `/auth/*` to `/dashboard`. |

Interceptor order (in `interceptors/index.ts`): Auth first, then Error.

## 7. Shared components – who does what
| Selector | Inputs / Outputs | Responsibility |
|---|---|---|
| `app-page-header` | `title`, `subtitle`, `icon`; content projection for action buttons | Page title row |
| `app-stat-card` | `label`, `value`, `icon`, `variant`, `format` (currency/percent/text), `hint` | KPI tile |
| `app-modal` | `title`, `size`; `(closed)` | Angular-driven Bootstrap modal (Esc and backdrop close). Render with `*ngIf`. |
| `app-confirm-dialog` | `title`, `message`, `confirmText`, `danger`, `busy`; `(confirmed)`, `(cancelled)` | Confirmation built on `app-modal` |
| `app-spinner` | `show`, `text` | Loading indicator |
| `app-empty-state` | `icon`, `title`, `message`; projected content | Empty list placeholder |
| `app-field-error` | `control`, `label` | First validation message for a touched/dirty control |
| `app-progress-bar` | `percent`, `warnAt`, `invert`, `showLabel` | Budget (green→yellow→red) and goal (`invert`) progress |
| `app-toast-container` | – | Renders `NotificationService` toasts (mounted once in `App`) |
| `lookup` pipe | `id \| lookup: list : idKey : labelKey` | Resolve an id to a display name |

## 8. Layout components
| Component | Responsibility |
|---|---|
| `MainLayoutComponent` | Authenticated shell: sidebar nav (`nav` array), responsive toggle, user name, logout (`AuthService.logout()` then to login), `<router-outlet>` |
| `AuthLayoutComponent` | Branded centered card hosting login/register |

## 9. Feature components – who does what
| Route | Component | Responsibility |
|---|---|---|
| `/auth/login` | `LoginComponent` | Credentials form, show/hide password, "session expired" notice, redirect to `returnUrl` |
| `/auth/register` | `RegisterComponent` | Registration form with confirm-password validator, then redirect to login |
| `/dashboard` | `DashboardComponent` | Month picker; stat cards, recent transactions, expense-by-category bars, budget utilisation, active goals |
| `/accounts` | `AccountsComponent` | List cards with balances, totals, add/edit modal, deactivate confirm |
| | `AccountFormComponent` | Name, type (Bank/Cash/Wallet), currency, opening balance (≥ 0) |
| `/categories` | `CategoriesComponent` | Income/Expense tabs, Default vs Custom badges, create |
| | `CategoryFormComponent` | Name + type; `defaultType` input pre-selects current tab |
| `/transactions` | `TransactionsComponent` | Filters (date, account, category, type), totals, table, add/edit/delete; loads accounts + categories for the form |
| | `TransactionFormComponent` | Type toggle, account, category filtered by type (resets on type change), amount > 0, date-time, description |
| `/transfers` | `TransfersComponent` | History table (account names via `lookup`), opens transfer modal; needs ≥ 2 accounts |
| | `TransferFormComponent` | From/To with validators: different accounts, amount > 0; warns on insufficient balance and currency mismatch |
| `/budgets` | `BudgetsComponent` | Month picker; per-category spent/remaining/utilisation with overspend badge |
| | `BudgetFormComponent` | Expense categories only, month → first-day date, amount > 0 |
| `/savings-goals` | `SavingsGoalsComponent` | Active goals plus completed/cancelled section, progress, update |
| | `GoalFormComponent` | Name, target > 0, saved ≤ target, date, status (edit only); auto-Completed when target reached |
| `/recurring` | `RecurringComponent` | Schedules table (frequency, next due, status) and create |
| | `RecurringFormComponent` | Type, account, category by type, amount, Weekly/Monthly/Yearly, first due date |

## 10. API contract assumptions (verify against FinTrack.API controllers)
- JSON is camelCase; list endpoints return arrays (or `{items}`); any response may be wrapped as `{ data }`.
- Login/refresh return `{ accessToken, refreshToken }`; refresh and logout take `{ refreshToken }`.
- `GET /transactions` params: `fromDate, toDate, accountId, categoryId, transactionType`.
- `GET /budgets?month=yyyy-MM-01`, `GET /dashboard?month=yyyy-MM-01`.
- Balance endpoint returns a number or `{ currentBalance \| balance }`.
- Not available in the planned API, so absent in the UI: edit/delete for budgets, categories and recurring schedules.

When a field name differs, change only `core/models/*` and the mapping in `DashboardService`.

## 11. Recipe: add a new feature
1. Add interfaces in `core/models/<x>.model.ts` and export from `index.ts`.
2. Add `core/services/<x>.service.ts` using `ApiService`; export from `services/index.ts`.
3. `features/<x>/`: `<x>.component` (smart), `<x>-form.component` (dumb, `@Input`/`@Output`), `<x>.module.ts` (imports `SharedModule`, `RouterModule.forChild`).
4. Register a lazy route in `app-routing-module.ts` under the guarded shell and add a nav item in `MainLayoutComponent.nav`.
5. Run `npx ng build --configuration development` before finishing.

## 12. Known limitations
- Tokens live in `localStorage` (XSS-readable); prefer an HttpOnly refresh cookie for production.
- `AccountService.getAll()` issues one balance request per account when the list omits `currentBalance`.
- No unit tests are generated (schematics use `skipTests`).
