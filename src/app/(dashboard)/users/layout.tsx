import { Suspense } from "react";
import type { Metadata } from "next";

// Sets the browser tab title for the Users page.
// (page.tsx is a Client Component, and those cannot export metadata.)
export const metadata: Metadata = { title: "Users" };

export default function UsersLayout({ children }: LayoutProps<"/users">) {
  // TanStack Table reads the current time while rendering in dev mode,
  // so Next.js needs the page inside <Suspense> (Cache Components rule).
  return <Suspense>{children}</Suspense>;
}
