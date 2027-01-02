"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function LocaleSwitcher({ locale, switchLanguageLabel, onNavigate }: { locale: Locale; switchLanguageLabel: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const target: Locale = locale === "fr" ? "en" : "fr";
  const switchedPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${target}`);
  return (
    <Link href={switchedPath || `/${target}`} aria-label={switchLanguageLabel} className="locale-switch" onClick={onNavigate}>
      <span className={locale === "fr" ? "locale-active" : ""}>FR</span>
      <span className="locale-divider">/</span>
      <span className={locale === "en" ? "locale-active" : ""}>EN</span>
    </Link>
  );
}
