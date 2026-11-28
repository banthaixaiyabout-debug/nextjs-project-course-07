"use client";

import { Construction } from "lucide-react";
import { useTranslation } from "@/i18n";

export function EmptyState() {
  const t = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed p-12 text-center text-muted-foreground">
      <Construction className="size-8" />
      <p className="text-sm">{t.common.placeholder}</p>
    </div>
  );
}
