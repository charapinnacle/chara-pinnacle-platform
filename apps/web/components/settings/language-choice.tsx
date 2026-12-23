import { localeNames, localizedPath, locales, type Locale } from "@/lib/i18n/locale";
import { siteMessages } from "@/lib/i18n/messages/common/site";
import { cn } from "@/lib/utils";

// The languages of the site, the current one marked. Plain links, as in the language switcher: the whole document changes
// language and direction, and the switch is remembered (rememberSwitch).
export function LanguageChoice({ lang, path }: { lang: Locale; path: string }) {
  return (
    <nav aria-label={siteMessages(lang).language}>
      <ul translate="no" className="flex flex-wrap gap-2">
        {locales.map((code) => (
          <li key={code}>
            <a
              href={localizedPath(path, code)}
              hrefLang={code}
              lang={code}
              aria-current={code === lang ? "true" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-lg border px-4 text-small font-medium transition-colors duration-150",
                code === lang ? "border-brand-ink/40 bg-accent text-accent-foreground" : "bg-card hover:bg-secondary",
              )}
            >
              {localeNames[code]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
