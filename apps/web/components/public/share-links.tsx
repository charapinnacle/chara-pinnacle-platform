"use client";

import { useState } from "react";
import { toastError } from "@/components/feedback/toast-store";
import { textLinkVariants } from "@/components/forms/text-link";
import { shareLinksMessages } from "@/lib/i18n/messages/public/share-links";
import { useLang } from "@/lib/i18n/use-lang";

export function ShareLinks({ url }: { url: string }) {
  const t = shareLinksMessages(useLang());
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      toastError(t.couldNotCopy, t.copyFromAddressBar);
    }
  }

  return (
    <button type="button" onClick={copy} className={textLinkVariants({ standalone: true, className: "cursor-pointer" })}>
      {copied ? t.linkCopied : t.copyLink}
    </button>
  );
}
