# CLAUDE.md — React Scaffold

Reference guide for any agent (human or AI) bootstrapping a new project from this scaffold. Copy this file into every new project and rename "Scaffold" / `scaffold.*` references to the new project's name.

---

## Workflow Principles

1. **Plan before coding**: For changes touching 3+ files, outline the approach first. Find a similar existing feature and follow its pattern. Reference: `src/features/example/` for a minimal feature module.
2. **Verify before done**: Run `npm run build` + `npm run typecheck` after every change. Fix all errors before reporting done.
3. **Minimal impact**: Only change what's necessary. Don't refactor surrounding code outside the task scope.
4. **Follow existing patterns**: Before implementing anything, find the closest existing example in the codebase and mirror its structure.
5. **Self-correct immediately**: If you introduce a bug or lint error, fix it right away.

---

## Development Commands

### Package Manager
This project uses **npm**.

```bash
npm install
npm run dev         # Vite dev server (port 8080)
npm run build       # Production build
npm run lint        # ESLint
npm run lint:fix    # ESLint with --fix
npm run typecheck   # tsc --noEmit
npm run test        # Vitest (single run)
npm run test:watch  # Vitest in watch mode
```

### Environment
Copy `.env.example` to `.env` and set:
```
VITE_API_URL=http://localhost:3000
PORT=8080
```

---

## Stack

| Concern | Library |
|---------|---------|
| Framework | React 18 + Vite 5 + TypeScript 5 |
| Routing | react-router-dom v6 |
| Server state | @tanstack/react-query v5 |
| HTTP client | axios (cookie-based, `withCredentials: true`) |
| Styling | Tailwind CSS v3 + shadcn/ui (Radix primitives) |
| Forms | react-hook-form + zod + @hookform/resolvers |
| i18n | i18next + react-i18next (es / en) |
| Notifications | sonner (toast) |
| Icons | lucide-react (`strokeWidth={1.75}`) |
| Dates | date-fns + react-day-picker |
| Tests | Vitest + @testing-library/react |
| Git hooks | husky + lint-staged |

---

## Project Structure

```
src/
├── App.tsx                        # QueryClientProvider + BrowserRouter + Routes
├── main.tsx                       # Entry point, imports i18n + index.css
├── index.css                      # HSL design tokens (light + dark) + Tailwind layers
│
├── lib/
│   ├── utils.ts                   # cn() helper (clsx + tailwind-merge)
│   ├── format-date.ts             # Locale-aware date-fns wrapper
│   ├── api/
│   │   ├── axios-client.ts        # Axios instance (withCredentials, baseURL from env, 401 refresh queue)
│   │   ├── api-client.ts          # Typed wrappers: get / getPaginated / post / put / delete
│   │   ├── build-url.ts           # URL builder — omits undefined/null/"" params
│   │   ├── query-client.ts        # QueryClient with global error toasts
│   │   └── types.ts               # PaginatedResponse<T>, PaginationMetadata
│   └── config/
│       ├── app-roles.ts           # APP_ROLES const + AppRole type
│       ├── nav.ts                 # Sidebar/top nav items
│       └── routes.ts              # ROUTES const — all app-level path strings
│
├── features/                      # One folder per domain entity (3-layer module)
│   ├── auth/
│   │   ├── api/                   # login.ts, logout.ts, get-me.ts
│   │   ├── hooks/                 # use-me.ts
│   │   └── utils/query-keys.ts
│   └── example/                   # Template — copy this when adding a new entity
│       ├── api/                   # get-examples.ts, create-example.ts, ...
│       ├── components/            # ExampleForm.tsx, example-schema.ts, ...
│       ├── hooks/                 # use-examples.ts, use-create-example.ts, ...
│       └── utils/
│           ├── query-keys.ts
│           └── types/index.ts     # ExampleDto, CreateExampleDto, ...
│
├── pages/
│   ├── Landing.tsx                # "/" — public
│   ├── Login.tsx                  # "/login" — public
│   ├── Home.tsx                   # "/home" — protected
│   └── NotFound.tsx               # "*"
│
├── components/
│   ├── ui/                        # shadcn/ui — do NOT modify
│   ├── layout/
│   │   ├── AppLayout.tsx          # Authenticated shell (header + <Outlet/>)
│   │   ├── PageHeader.tsx         # Title + description + optional action
│   │   └── EmptyState.tsx         # Reusable empty state
│   ├── auth/
│   │   └── RequireAuth.tsx        # Route guard — renders null while loading, redirects to /login if unauth
│   └── LanguageSwitcher.tsx
│
├── store/
│   └── useAuth.ts                 # Auth hook (login/logout/isAuthenticated via React Query)
│
├── test/
│   ├── setup.ts                   # @testing-library/jest-dom side-effect import
│   └── example.test.ts
│
└── i18n/
    ├── index.ts                   # i18next init (localStorage key: "scaffold.lang")
    └── locales/{es,en}.ts         # Flat translation dictionaries
```

---

## API Integration Pattern

Three layers per feature module.

### Layer 1 — API functions (`features/{entity}/api/*.ts`)

One file per operation. Uses `apiClient` from `@/lib/api/api-client` and `buildUrl` for query params.

```typescript
// features/example/api/get-examples.ts
import { apiClient } from "@/lib/api/api-client";
import { buildUrl } from "@/lib/api/build-url";
import type { PaginatedResponse } from "@/lib/api/types";
import type { ExampleDto } from "@/features/example/utils/types";

export async function getExamples(params?: { page?: number; perPage?: number }): Promise<PaginatedResponse<ExampleDto>> {
  return apiClient.getPaginated<ExampleDto>(buildUrl("/examples", params));
}
```

**Rules:**
- DTOs live in `features/{entity}/utils/types/index.ts` — never inline them
- **Always use `buildUrl`** for query params — never string interpolation or `URLSearchParams`
- `false` and `0` ARE sent; `undefined`, `null`, `""` are omitted

### Layer 2 — React Query hooks (`features/{entity}/hooks/*.ts`)

```typescript
// features/example/hooks/use-examples.ts
import { useQuery } from "@tanstack/react-query";
import { getExamples } from "@/features/example/api/get-examples";
import { EXAMPLE_QUERY_KEYS } from "@/features/example/utils/query-keys";

export function useExamples() {
  return useQuery({
    queryKey: [EXAMPLE_QUERY_KEYS.GET_EXAMPLES],
    queryFn: () => getExamples({ page: 1, perPage: 50 }),
    select: (data) => data.items,
  });
}
```

```typescript
// features/example/hooks/use-create-example.ts
export function useCreateExample() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createExample,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [EXAMPLE_QUERY_KEYS.GET_EXAMPLES] });
    },
  });
}
```

**Rules:**
- Mutation hooks own `onSuccess` cache invalidation — components do NOT pass per-call `onSuccess`
- Use `isLoading` (not `isFetching`) when showing skeletons — avoids table flicker on refetch
- Query keys live in `utils/query-keys.ts` as a `const` object — never raw strings in `queryKey`

### Layer 3 — Components

Consume hooks. Handle loading / empty / error states explicitly:
```tsx
{isLoading && <div className="p-8 text-center text-sm text-muted-foreground">{t("common.loading")}</div>}
{!isLoading && items.length === 0 && <EmptyState ... />}
{!isLoading && items.length > 0 && <Table ... />}
```

---

## Query Keys Pattern

```typescript
// utils/query-keys.ts
export const EXAMPLE_QUERY_KEYS = {
  GET_EXAMPLES: "get-examples",
  GET_EXAMPLE: "get-example",
} as const;
```

Include filter params in the `queryKey` array for correct cache invalidation:
```typescript
queryKey: [EXAMPLE_QUERY_KEYS.GET_EXAMPLES, debouncedSearch, page, perPage]
```

---

## API Client — Important Notes

Backend returns **raw DTOs** with no wrapper envelope. Responses are:
- Single entity: `{ id, name, ... }`
- Paginated list: `{ items: [...], pagination: { currentPage, perPage, totalItems, totalPages, hasMore } }`

`apiClient.get<T>()` returns `T` directly; `apiClient.getPaginated<T>()` returns `PaginatedResponse<T>`.

Auth uses **HTTP-only cookies** (`accessToken` + `refreshToken`). All requests use `withCredentials: true`. There is no Authorization header / Bearer token. The axios interceptor at `src/lib/api/axios-client.ts` automatically retries 401s once by hitting `/auth/refresh`, queuing concurrent requests during refresh, and redirecting to `/login` on refresh failure.

---

## Authentication

`useAuth` (`src/store/useAuth.ts`) is a React Query–backed hook:
```typescript
const { user, isAuthenticated, isLoading, login, logout, loginPending } = useAuth();
```

- `login(email, password)` — async, throws on failure
- `logout()` — async, clears query cache
- `isLoading` — true while the initial `/auth/me` request is in flight

`RequireAuth` renders `null` while `isLoading` is true, then redirects to `/login` if unauthenticated.

**FORBIDDEN:**
```typescript
// ❌ WRONG — synchronous login
const ok = login(email, password);

// ✅ CORRECT — async login
try {
  await login(email, password);
  navigate(from);
} catch {
  setError(t("auth.error"));
}
```

---

## Routing

All route paths are defined as constants in `src/lib/config/routes.ts`. **Never hardcode path strings** — always import from `ROUTES`.

```typescript
import { ROUTES } from "@/lib/config/routes";
navigate(ROUTES.HOME);
<Route path={ROUTES.HOME} element={<HomePage />} />
```

Protected routes nest inside `<RequireAuth>` → `<AppLayout>` in `App.tsx`.

To add a new protected page:
1. Add the path to `ROUTES` in `src/lib/config/routes.ts`.
2. Create `src/pages/MyPage.tsx` using `<PageHeader />`.
3. Add it inside the `RequireAuth` + `AppLayout` block in `App.tsx` using `ROUTES.*`.
4. Add a nav entry in `src/lib/config/nav.ts`.
5. Add i18n keys to `src/i18n/locales/es.ts` **and** `en.ts` simultaneously.

---

## Adding a New Feature Module

1. Copy `src/features/example/` to `src/features/<entity>/` and rename:
   - `EXAMPLE_QUERY_KEYS` → `<ENTITY>_QUERY_KEYS`
   - `ExampleDto` → `<Entity>Dto`
   - File names: `get-examples.ts` → `get-<entities>.ts`, etc.
2. Implement the API functions in `api/` (one file per operation).
3. Implement the React Query hooks in `hooks/`.
4. Define the zod schema + form component in `components/`.
5. Create the page in `src/pages/<Entity>.tsx`.
6. Register the route in `ROUTES` and `App.tsx`.
7. Add nav entry to `src/lib/config/nav.ts`.
8. Add i18n keys to both `es.ts` and `en.ts`.
9. Run `npm run typecheck` + `npm run lint` + `npm run build`.

---

## Internationalization (i18n)

- Default language: `es`. Supported: `es`, `en`.
- Detection: `localStorage` (key: `scaffold.lang` — rename per project) → browser.
- **Every user-visible string must use `t("namespace.key")`** — no literals in JSX.
- When adding a key: add to `es.ts` **and** `en.ts` simultaneously, same tree shape.

---

## Design and Styling

### Token rule (critical)
All colors use semantic HSL tokens defined in `src/index.css`. **Never** use raw color classes (`bg-white`, `text-black`, hex, `bg-gray-100`).

Use: `bg-background`, `bg-card`, `bg-muted`, `bg-accent`, `text-foreground`, `text-muted-foreground`, `border-border`, `bg-primary`, `text-primary-foreground`, `bg-destructive`.

### Components
- Reuse shadcn/ui before creating something new. Pull additional primitives with `npx shadcn@latest add <component>`.
- Combine classes with `cn()` from `@/lib/utils`.
- Icons: `lucide-react` with `strokeWidth={1.75}`, size `h-4 w-4` / `h-5 w-5`.

### Page layout pattern
```tsx
export default function MyPage() {
  const { t } = useTranslation();
  return (
    <>
      <PageHeader
        title={t("namespace.title")}
        description={t("namespace.description")}
        action={<Button onClick={openNew}><Plus className="h-4 w-4" /> {t("namespace.add")}</Button>}
      />
      {/* table / cards / empty state */}
    </>
  );
}
```

`AppLayout` wraps content in `mx-auto max-w-7xl px-6 py-8` — pages don't add an outer container.

---

## Forms

- `react-hook-form` + `zod` schema + `zodResolver`.
- Use shadcn/ui `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormMessage`.
- Validation messages go through i18n.
- Create/edit dialogs use `Dialog` from shadcn/ui; controlled open state lives on the page.

```typescript
// features/example/components/example-schema.ts
import { z } from "zod";

export const exampleSchema = z.object({
  name: z.string().min(1).max(120),
});

export type ExampleFormValues = z.infer<typeof exampleSchema>;
```

---

## Error Handling

**Query errors** are handled globally in `query-client.ts` (shows a toast). Suppress per-query with `meta: { suppressErrorToast: true }`. The `auth-me` key is always suppressed.

**Mutation errors** — wrap `mutateAsync` in the component:
```typescript
try {
  await mutation.mutateAsync(data);
  toast.success(t("entity.created"));
  setOpen(false);
} catch {
  toast.error(t("common.error"));
}
```

**FORBIDDEN:**
```typescript
// ❌ Empty catch
catch {}

// ❌ Swallowing errors silently
catch (e) { console.log(e) }

// ✅ Always handle or log
catch {
  toast.error(t("common.error"));
}
```

---

## TypeScript Rules

- **No `any`** — use `unknown`, generics, or proper types.
- **No non-null assertions (`!`)** unless the value is guaranteed (e.g., after `enabled: !!id` guard).
- Use `type` imports when only importing types: `import type { Foo } from "..."`.

---

## Code Quality

- **Imports**: always use `@/` alias — never relative `../../` paths.
- **Components**: PascalCase, default export for pages, named export for reusable components.
- **Hooks**: `use*` prefix.
- **Constants**: `SCREAMING_SNAKE_CASE`.
- **No comments** unless the WHY is non-obvious. Never narrate what the code does.
- Keep components under ~200 lines; extract when mixing responsibilities.

---

## Git Hooks

- `husky` is installed via the `prepare` script — runs automatically on `npm install`.
- `lint-staged` runs `eslint --fix` on staged `.ts` / `.tsx` files before each commit (`.husky/pre-commit`).
- To bypass in emergencies: `git commit --no-verify`.

---

## When Starting a New Project From This Scaffold

1. `git clone <scaffold> <new-project>` and `rm -rf .git && git init`.
2. Update `package.json` `name` field.
3. Update `<title>` and `<meta name="description">` in `index.html`.
4. Update `i18n` localStorage key `scaffold.lang` in `src/i18n/index.ts`.
5. Update `app.name` and `app.tagline` in `src/i18n/locales/{es,en}.ts`.
6. Adjust HSL tokens in `src/index.css` to match brand.
7. Delete `src/features/example/` once a real feature is in place.
8. Keep this `CLAUDE.md` updated as conventions evolve.

---

## Pre-PR Checklist

- [ ] New i18n keys added to both `es.ts` and `en.ts`
- [ ] Semantic color tokens only — no raw Tailwind colors
- [ ] New route added to `ROUTES` in `src/lib/config/routes.ts` — no hardcoded path strings
- [ ] New protected page is inside `RequireAuth` + `AppLayout` in `App.tsx`
- [ ] New feature follows the 3-layer structure (`api/`, `hooks/`, `utils/query-keys.ts`)
- [ ] New DTO types live in `features/<entity>/utils/types/index.ts`
- [ ] Mutations use `onSuccess` invalidation in the hook, not per-call callbacks
- [ ] Loading / empty / error states handled in every data-displaying component
- [ ] No `any` types, no empty catch blocks
- [ ] `npm run build` passes
- [ ] `npm run typecheck` passes
- [ ] `npm run lint` passes
