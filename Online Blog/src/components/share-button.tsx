"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

export function ShareButton({ label, copiedLabel }: { label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const shareData = { title: document.title, url: window.location.href };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }
      await navigator.clipboard.writeText(shareData.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // A user may dismiss the native share sheet; no error message is needed.
    }
  }
  return <button className="share-button" onClick={share} type="button"><span>{copied ? <Check size={14} /> : <Share2 size={14} />}</span>{copied ? copiedLabel : label}</button>;
}
