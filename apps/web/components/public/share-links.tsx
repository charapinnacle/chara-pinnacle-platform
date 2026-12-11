"use client";

import { useState } from "react";
import { toastError } from "@/components/feedback/toast-store";
import { textLinkVariants } from "@/components/forms/text-link";

export function ShareLinks({ url }: { url: string }) {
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
    <button type="button" onClick={copy} className={textLinkVariants({ standalone: true, className: "cursor-pointer" })}>
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}
