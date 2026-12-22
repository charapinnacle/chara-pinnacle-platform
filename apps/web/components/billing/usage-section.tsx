import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { limitLabel } from "@/lib/billing/limits";
import { classifyUsage, type UsageState } from "@/lib/billing/usage";
import type { Usage } from "@/lib/dal/billing";
import type { Locale } from "@/lib/i18n/locale";
import { billingPageMessages } from "@/lib/i18n/messages/company/billing-page";

type UsageSectionProps = { usage: Usage[]; upgradeHref: string | null; lang: Locale };

// Usage against the limits of the plan. The state is said in words next to the bar, so that colour is not the only cue.
export function UsageSection({ usage, upgradeHref, lang }: UsageSectionProps) {
  const t = billingPageMessages(lang).usage;
  const stateTexts: Record<UsageState, string | null> = { ok: null, unlimited: null, at_limit: t.limitReached, over_limit: t.overLimit };
  return (
    <Card as="section" aria-labelledby="usage-heading" className="gap-4">
      <h2 id="usage-heading" className="text-h2">
        {t.heading}
      </h2>
      <ul className="grid gap-5">
        {usage.map(({ key, used, limit, applies }) => {
          const level = classifyUsage(used, limit, lang);
          const name = limitLabel(key, "employer", lang);
          const notIncluded = limit === 0 && used === 0;
          const stateText = notIncluded ? null : stateTexts[level.state];
          return (
            <li key={key} className="grid gap-2">
              <p className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="font-medium">{name}</span>
                <span>{notIncluded ? t.notIncluded : level.label}</span>
              </p>
              {limit !== null && level.percent !== null && !notIncluded ? (
                <div
                  role="progressbar"
                  aria-label={name}
                  aria-valuemin={0}
                  aria-valuemax={limit}
                  aria-valuenow={Math.min(used, limit)}
                  aria-valuetext={level.label}
                  className="h-2 overflow-hidden rounded-full bg-muted"
                >
                  {/* An SVG attribute, not a style attribute, sets the width: the CSP allows no inline style. */}
                  <svg aria-hidden viewBox="0 0 100 1" preserveAspectRatio="none" className="block size-full">
                    <rect width={level.percent} height="1" className={level.state === "ok" ? "fill-primary" : "fill-destructive"} />
                  </svg>
                </div>
              ) : null}
              {stateText ? (
                <p className="text-small font-medium">
                  {stateText}
                  {upgradeHref ? (
                    <>
                      {". "}
                      <TextLink href={upgradeHref} aria-label={t.upgradeNamed(name)}>
                        {t.upgrade}
                      </TextLink>
                    </>
                  ) : null}
                </p>
              ) : null}
              {level.state === "over_limit" ? (
                <p className="text-small text-muted-foreground">{applies ? t.overLimitKept[key] : t.overLimitNotEnforced}</p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
