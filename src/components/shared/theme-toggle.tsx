"use client";

import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/i18n";
import { useSettingsStore } from "@/store/settings-store";

export function ThemeToggle() {
  const toggleTheme = useSettingsStore((state) => state.toggleTheme);
  const t = useTranslation();

  return (
    <Button variant="ghost" size="icon" onClick={toggleTheme}>
      {/* CSS picks the icon, so it is right even before settings load */}
      <Sun className="dark:hidden" />
      <Moon className="hidden dark:block" />
      <span className="sr-only">{t.header.toggleTheme}</span>
    </Button>
  );
}
