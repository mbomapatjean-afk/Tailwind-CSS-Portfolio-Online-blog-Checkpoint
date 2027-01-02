"use client";

import { useLinkStatus } from "next/link";
import { useParams } from "next/navigation";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";

const loadingMessages: Record<Locale, string> = {
  fr: "Chargement de la page…",
  en: "Loading page…",
};

export function PageLoadingIndicator() {
  const { locale } = useParams<{ locale: Locale }>();
  const message = loadingMessages[locale] ?? loadingMessages.fr;

  return (
    <div className="page-loading-overlay" role="status" aria-live="polite" aria-atomic="true">
      <span className="page-loading-spinner" aria-hidden="true" />
      <span className="page-loading-label">{message}</span>
    </div>
  );
}

export function LinkPendingIndicator({ locale }: { locale: Locale }) {
  const { pending } = useLinkStatus();
  const message = loadingMessages[locale];
  if (!pending || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="link-pending-overlay"
      role="status"
      aria-live="polite"
      aria-atomic="true"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      <span className="link-pending-spinner" aria-hidden="true" />
      <span>{message}</span>
    </div>,
    document.body,
  );
}