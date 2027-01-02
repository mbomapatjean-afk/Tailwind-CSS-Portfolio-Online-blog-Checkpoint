import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { isLocale, locales } from "@/lib/i18n";
import { getMessages } from "@/lib/content";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) return {};
  const messages = await getMessages(rawLocale);
  return {
    title: { default: "Joyce Akré", template: "%s | Joyce Akré" },
    description: messages.heroText,
    applicationName: "Joyce Akré Official Journal",
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://joyceakre.com"),
    openGraph: {
      type: "website",
      siteName: "Joyce Akré",
      title: "Joyce Akré — Official Journal",
      description: messages.heroText,
      locale: rawLocale === "fr" ? "fr_FR" : "en_US",
    },
  };
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fbf8f6" };
export const dynamicParams = false;
export const revalidate = 3600;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({ children, params }: Readonly<{ children: ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as import("@/lib/i18n").Locale;
  const messages = await getMessages(locale);
  const headerMessages = { nav: messages.nav, writeCta: messages.writeCta, accessibility: messages.accessibility, brandDescriptor: messages.brandDescriptor };

  return (
    <html lang={locale}>
      <body>
        <SiteHeader locale={locale} messages={headerMessages} />
        <main>{children}</main>
        <SiteFooter locale={locale} messages={messages} />
      </body>
    </html>
  );
}
