# FinTrack PFM UI (Angular 21, NgModule-based)

Frontend for the **FinTrack.API** (.NET 8 + PostgreSQL). All components, directives and pipes use `standalone: false`
and are organised into NgModules. Styling is Bootstrap 5.3 + Bootstrap Icons.

## Run
```bash
npm install
# 1. set the API URL in src/environments/environment.development.ts (https URL printed by `dotnet run`)
# 2. make sure the API's Cors:AllowedOrigins contains http://localhost:4200
npm start            # http://localhost:4200
npm run build        # production build (uses src/environments/environment.ts)
```

## Structure
```
src/app
├── core/                  # singletons, imported once (CoreModule)
│   ├── models/            # typed request/response contracts (adjust here if the API differs)
│   ├── services/          # token, api (HttpClient wrapper), auth, notification + one service per API resource
│   ├── interceptors/      # AuthInterceptor (Bearer + refresh-on-401), ErrorInterceptor (toasts)
│   └── guards/            # authGuard, guestGuard (functional)
├── shared/                # SharedModule: reusable dumb components (@Input/@Output), pipe, date utils
├── layout/                # LayoutModule: MainLayout (sidebar/topbar), AuthLayout
└── features/              # lazy-loaded modules: auth, dashboard, accounts, categories,
                           # transactions, transfers, budgets, savings-goals, recurring
```

## Patterns
- **JWT**: `TokenService` stores tokens; `AuthInterceptor` adds `Authorization: Bearer`, and on 401 calls
  `POST /auth/refresh` once (parallel requests wait for it), replays the request, else logs out.
  Login/register/refresh URLs are not given a token.
- **Smart/dumb components**: list pages load data and call services; `*-form` components receive data via
  `@Input()` and emit `@Output()` events (`save`, `cancel`).
- **Guards**: private routes require a valid/refreshable session; `/auth/*` is for guests only.
- **Errors**: `ErrorInterceptor` turns ProblemDetails / validation errors into toasts.

## API assumptions (verify against your controllers)
Controllers/DTOs were not in the upload, so contracts come from the main README. JSON is camelCase.
- `POST /auth/login` → `{ accessToken, refreshToken, ... }`; `/auth/refresh` and `/auth/logout` take `{ refreshToken }`.
- Responses may be raw or wrapped as `{ data: ... }` / `{ items: [...] }` (both handled in `ApiService`).
- `GET /accounts/{id}/balance` returns a number or `{ currentBalance | balance }`.
- `GET /transactions` query: `fromDate,toDate,accountId,categoryId,transactionType`; `GET /budgets?month=yyyy-MM-01`;
  `GET /dashboard?month=yyyy-MM-01`.
If a field name differs, change it in `core/models` (and `DashboardService` mapping) only.
