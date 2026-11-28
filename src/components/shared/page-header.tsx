"use client";

import { useTranslation } from "@/i18n";

type PageKey = "dashboard" | "users" | "products" | "carts";

// Shows the translated title and description for a page.
export function PageHeader({ page }: { page: PageKey }) {
  const t = useTranslation();

  return (
    <div className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight">{t[page].title}</h1>
      <p className="text-sm text-muted-foreground">{t[page].description}</p>
    </div>
  );
}
