"use client";

import { X } from "lucide-react";
import dynamic from "next/dynamic";
import { Toast } from "radix-ui";
import { cva } from "class-variance-authority";
import type { ToastItem } from "@/components/feedback/toast-store";
import { cardVariants } from "@/components/layout/card";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang } from "@/lib/i18n/use-lang";
import { cn } from "@/lib/utils";

// The Toaster fetches this view on every page after hydration; the link component (and next/link with it) is fetched
// only when a toast has a link, so it stays out of that chunk.
const TextLink = dynamic(() => import("@/components/forms/text-link").then((module) => module.TextLink), { ssr: false });

const toastVariants = cva(
  cn(
    cardVariants({ elevated: true }),
    "pointer-events-auto relative flex w-full items-start pe-12 text-foreground data-[state=open]:animate-in data-[state=open]:slide-in-from-bottom-4",
  ),
  {
    variants: {
      variant: {
        default: "",
        error: "border-destructive",
      },
    },
  },
);

export default function ToastView({
  items,
  onDismiss,
}: {
  items: ToastItem[];
  onDismiss: (id: number) => void;
}) {
  const t = siteMessages(useLang());
  return (
    <Toast.Provider label={t.notification} swipeDirection="down">
      {items.map(({ id, title, description, offline, link, variant }) => (
        <Toast.Root
          key={id}
          type={variant === "error" ? "foreground" : "background"}
          duration={variant === "error" || link ? Infinity : undefined}
          onOpenChange={(open) => {
            if (!open) onDismiss(id);
          }}
          className={toastVariants({ variant })}
        >
          <div className="grid gap-1">
            <Toast.Title className="text-small font-medium">{title}</Toast.Title>
            {description || offline ? (
              <Toast.Description className="text-small text-muted-foreground">
                {description ?? t.checkConnection}
              </Toast.Description>
            ) : null}
            {link ? (
              <TextLink href={link.href} className="text-small">
                {link.label}
              </TextLink>
            ) : null}
          </div>
          <Toast.Close
            aria-label={t.dismissNotification}
            className="absolute end-1 top-1 rounded-md p-3.5 text-muted-foreground hover:text-foreground"
          >
            <X aria-hidden className="size-4" />
          </Toast.Close>
        </Toast.Root>
      ))}
      <Toast.Viewport className="fixed inset-x-0 bottom-0 z-50 m-0 flex max-h-dvh list-none flex-col gap-2 p-4 outline-none sm:inset-x-auto sm:end-0 sm:w-96" />
    </Toast.Provider>
  );
}
