"use client";

import { Languages } from "lucide-react";
import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { MenuDisclosure } from "@/components/layout/menu-disclosure";
import { localeNames, localizedPath, locales } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { useLang, useLanguagesReleased } from "@/lib/i18n/use-lang";
import { cn } from "@/lib/utils";

type Props = { placement?: "above" | "below"; compact?: boolean; className?: string };

// The same page in each language, once release_languages is on. Plain links, not client navigation: the whole document
// changes language and direction.
export function LanguageSwitcher(props: Props) {
  if (!useLanguagesReleased()) return null;
  return (
    <Suspense fallback={null}>
      <Switcher {...props} />
    </Suspense>
  );
}

function Switcher({ placement = "above", compact = false, className }: Props) {
  const lang = useLang();
  const pathname = usePathname();
  const query = useSearchParams().toString();
  return (
    <MenuDisclosure
      placement={placement}
      className={className}
      icon={<Languages aria-hidden className="size-4 shrink-0" />}
      label={
        <>
          <span className="sr-only">{siteMessages(lang).language}: </span>
          {compact ? <span aria-hidden translate="no">{lang.toUpperCase()}</span> : null}
          <span translate="no" className={cn(compact && "sr-only")}>{localeNames[lang]}</span>
        </>
      }
    >
      <ul translate="no" className="grid gap-1">
        {locales.map((code) => (
          <li key={code}>
            <a
              href={`${localizedPath(pathname, code)}${query ? `?${query}` : ""}`}
              hrefLang={code}
              lang={code}
              aria-current={code === lang ? "true" : undefined}
              className={cn(
                "flex min-h-11 items-center rounded-lg px-3 text-small font-medium text-foreground transition-colors duration-150 hover:bg-secondary",
                code === lang && "bg-accent text-accent-foreground",
              )}
            >
              {localeNames[code]}
            </a>
          </li>
        ))}
      </ul>
    </MenuDisclosure>
  );
}
