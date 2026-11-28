# Fake Store Admin — Next.js Beginner Course

A starter admin layout for the [Fake Store API](https://fakestoreapi.com/docs).

**Tech stack:** Next.js (App Router) · Tailwind CSS · shadcn/ui · lucide-react · Zustand

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. You will be sent to `/login`.

## Folder structure

```
src/
├── app/                      # Routes (each folder = a URL)
│   ├── layout.tsx            # Root layout: fonts, theme script, providers
│   ├── globals.css           # Tailwind + shadcn theme colors (light & dark)
│   ├── (auth)/               # Route group: pages WITHOUT the sidebar
│   │   ├── layout.tsx
│   │   └── login/page.tsx    # → /login
│   └── (dashboard)/          # Route group: pages WITH sidebar + header
│       ├── layout.tsx
│       ├── dashboard/page.tsx  # → /dashboard
│       ├── users/page.tsx      # → /users
│       ├── products/page.tsx   # → /products
│       └── carts/page.tsx      # → /carts
├── components/
│   ├── ui/                   # shadcn components (added with `npx shadcn add ...`)
│   ├── layout/               # Sidebar, mobile drawer, header, user menu
│   ├── shared/               # Theme toggle, language switcher, page header
│   ├── auth/                 # Login form
│   └── dashboard/            # Dashboard widgets
├── config/navigation.ts      # Sidebar links (add new menu items here)
├── i18n/                     # Translations: en.ts, lo.ts + useTranslation()
├── providers/                # SettingsProvider (applies theme & language)
├── store/settings-store.ts   # Zustand store for theme + language (saved in localStorage)
└── lib/utils.ts              # cn() helper for class names
```

> Folders in `(parentheses)` are **route groups**: they share a layout but do not appear in the URL.

## Common tasks

**Add a sidebar page**

1. Create `src/app/(dashboard)/orders/page.tsx`
2. Add a link in `src/config/navigation.ts`
3. Add the label to `nav` in `src/i18n/en.ts` and `src/i18n/lo.ts`

**Use a translation in a component**

```tsx
"use client";
import { useTranslation } from "@/i18n";

const t = useTranslation();
return <h1>{t.nav.dashboard}</h1>;
```

**Add a language**

1. Copy `src/i18n/en.ts` to a new file, for example `th.ts`, and translate it
2. Add the code to `Language` in `src/store/settings-store.ts`
3. Register it in `dictionaries` and `languages` in `src/i18n/index.ts`

**Add a shadcn component**

```bash
npx shadcn@latest add table
```

## Fake Store API endpoints

| Page     | Endpoint                               |
| -------- | -------------------------------------- |
| Login    | `POST https://fakestoreapi.com/auth/login` |
| Users    | `GET https://fakestoreapi.com/users`    |
| Products | `GET https://fakestoreapi.com/products` |
| Carts    | `GET https://fakestoreapi.com/carts`    |
