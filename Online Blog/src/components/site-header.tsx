"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LocaleSwitcher } from "@/components/locale-switcher";
import type { Locale } from "@/lib/i18n";
import type { HeaderMessages } from "@/lib/content";

export function SiteHeader({ locale, messages }: { locale: Locale; messages: HeaderMessages }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === `/${locale}` || pathname === `/${locale}/`;
  const links = [
    { href: `/${locale}`, label: messages.nav.home },
    { href: `/${locale}/about`, label: messages.nav.about },
    { href: `/${locale}/blog`, label: messages.nav.journal },
    { href: `/${locale}/contact`, label: messages.nav.contact },
  ];
  const nav = (mobile = false) => links.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      onClick={() => mobile && setOpen(false)}
      aria-current={pathname === link.href ? "page" : undefined}
      className={`nav-link ${pathname === link.href || (link.href !== `/${locale}` && pathname.startsWith(link.href)) ? "nav-link-active" : ""}`}
    >
      {link.label}
    </Link>
  ));

  return (
    <header className={`site-header ${isHomePage ? "site-header-home" : "site-header-inner-page"}`}>
      <div className="header-inner shell">
        <Link href={`/${locale}`} className="brand" onClick={() => setOpen(false)} aria-label={messages.accessibility.home}>
          <span className="brand-mark">J<span>A</span></span>
          <span className="brand-copy"><strong>Joyce Akré</strong><small>{messages.brandDescriptor}</small></span>
        </Link>

        <nav className="desktop-nav" aria-label={messages.accessibility.navigation}>
          {nav()}
        </nav>

        <div className="header-actions">
          <LocaleSwitcher locale={locale} switchLanguageLabel={messages.accessibility.switchLanguage} onNavigate={() => setOpen(false)} />
          <Link className="header-cta" href={`/${locale}/contact`}>
            {messages.writeCta}<ArrowUpRight size={15} />
          </Link>
          <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? messages.accessibility.closeMenu : messages.accessibility.openMenu} aria-expanded={open} aria-controls="mobile-navigation">
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className={`mobile-nav ${open ? "mobile-nav-open" : ""}`} aria-label={messages.accessibility.navigationMobile}>
        {nav(true)}
        <LocaleSwitcher locale={locale} switchLanguageLabel={messages.accessibility.switchLanguage} onNavigate={() => setOpen(false)} />
      </nav>
    </header>
  );
}
