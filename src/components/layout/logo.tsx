"use client";

import Link from "next/link";
import { Store } from "lucide-react";
import { useTranslation } from "@/i18n";

export function Logo() {
  const t = useTranslation();

  return (
    <Link href="/dashboard" className="flex items-center gap-2 font-semibold">
      <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Store className="size-4" />
      </span>
      {t.app.name}
    </Link>
  );
}
