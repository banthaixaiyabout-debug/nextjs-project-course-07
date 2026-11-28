"use client";

import { useSettingsStore, type Language } from "@/store/settings-store";
import en from "./en";
import lo from "./lo";

// English is the source of truth: every other language must have the same keys.
export type Dictionary = typeof en;

export const dictionaries: Record<Language, Dictionary> = { en, lo };

export const languages: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "lo", label: "ລາວ" },
];

// Usage: const t = useTranslation();  t.nav.dashboard
export function useTranslation() {
  const language = useSettingsStore((state) => state.language);
  return dictionaries[language];
}
