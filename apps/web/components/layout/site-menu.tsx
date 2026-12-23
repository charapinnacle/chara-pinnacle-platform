"use client";

import { Menu, X } from "lucide-react";
import { useRef, useState, useSyncExternalStore } from "react";
import { BrandLink } from "@/components/layout/brand";
import { PageContainer } from "@/components/layout/page-container";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { useLang } from "@/lib/i18n/use-lang";
import { cn } from "@/lib/utils";

const subscribe = () => () => {};

const SITE_MENU_ID = "site-menu";

// A bare icon with a 44 px target; the negative margin lines the glyph up with the edge of the page.
const controlClassName =
  "-me-3 inline-flex size-11 items-center justify-center rounded-lg text-foreground transition-colors duration-150 hover:bg-secondary";

// The menu of the public header below 1280 px (wider, the header shows its links), and of the signed-in area below 1024 px
// (className hides the button from there): a modal dialog, so the rest of the page is inert while it is open, focus
// stays inside it and Escape closes it; closed, it is not displayed, so neither the keyboard nor assistive technology
// reaches it. It covers the screen with a copy of the header's bar, logo and close button where the logo and the menu
// button are, so the header seems to stay while its icon turns into a cross and the links fade in below. Without
// JavaScript the button and the close control are links to the panel and away from it, which shows the panel through
// :target (the server render and the hydration pass see the links).
export function SiteMenu({ homeHref, className = "xl:hidden", children }: { homeHref: string; className?: string; children: React.ReactNode }) {
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const t = navigationMessages(useLang());
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  function show() {
    // A page scrolled a little has moved the header up: the copy of its bar moves up as much, so nothing jumps.
    const header = button.current?.closest("header")?.getBoundingClientRect().top ?? 0;
    dialog.current?.style.setProperty("--menu-shift", `${Math.min(0, header)}px`);
    dialog.current?.showModal();
    close.current?.focus();
    setOpen(true);
  }

  function onClose() {
    setOpen(false);
    button.current?.focus();
  }

  // A link of the panel opens its page. Log out of the signed-in area says that it failed in a toast, which the open
  // dialog would cover. A button that opens a panel of the menu (the languages) leaves it open.
  function onClick(event: React.MouseEvent<HTMLDialogElement>) {
    if (event.target instanceof Element && event.target.closest("a, button[type='button']:not([aria-expanded])")) event.currentTarget.close();
  }

  const label = (
    <>
      <Menu aria-hidden className="size-5" />
      <span className="sr-only">{t.menu}</span>
    </>
  );

  return (
    <>
      {interactive ? (
        <button
          ref={button}
          type="button"
          aria-expanded={open}
          aria-controls={SITE_MENU_ID}
          aria-haspopup="dialog"
          onClick={show}
          className={cn(controlClassName, className)}
        >
          {label}
        </button>
      ) : (
        <a href={`#${SITE_MENU_ID}`} className={cn(controlClassName, className)}>
          {label}
        </a>
      )}
      <dialog
        ref={dialog}
        id={SITE_MENU_ID}
        aria-label={t.menu}
        onClose={onClose}
        onClick={onClick}
        className={cn(
          "group/menu fixed inset-x-0 top-[var(--menu-shift,0px)] bottom-0 m-0 h-auto max-h-none w-full max-w-none flex-col overflow-y-auto overscroll-contain bg-background text-foreground outline-none",
          "opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200 ease-brand open:flex open:opacity-100 starting:open:opacity-0 motion-reduce:transition-none",
          !interactive && "target:flex target:opacity-100",
        )}
      >
        <div className="sticky top-0 z-10 shrink-0 border-b bg-background">
          <PageContainer className="flex min-h-18 items-center justify-between">
            <BrandLink href={homeHref} />
            {interactive ? (
              <button ref={close} type="button" onClick={() => dialog.current?.close()} className={controlClassName}>
                <X aria-hidden className="size-5" />
                <span className="sr-only">{t.closeMenu}</span>
              </button>
            ) : (
              <a href="#" className={controlClassName}>
                <X aria-hidden className="size-5" />
                <span className="sr-only">{t.closeMenu}</span>
              </a>
            )}
          </PageContainer>
        </div>
        <PageContainer className="flex flex-1 flex-col pt-6 pb-[max(2rem,env(safe-area-inset-bottom))]">{children}</PageContainer>
      </dialog>
    </>
  );
}
