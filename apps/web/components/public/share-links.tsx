"use client";

import { useState } from "react";
import { toastError } from "@/components/feedback/toast-store";
import { TextLink, textLinkVariants } from "@/components/forms/text-link";

type ShareLinksProps = { url: string; text: string };

export function ShareLinks({ url, text }: ShareLinksProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      toastError("Could not copy the link", "Copy it from the address bar instead.");
    }
  }

  return (
    <div className="flex flex-wrap gap-x-6">
      <TextLink
        standalone
        href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        prefetch={false}
      >
        Share on WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </TextLink>
      <button type="button" onClick={copy} className={textLinkVariants({ standalone: true, className: "cursor-pointer" })}>
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
