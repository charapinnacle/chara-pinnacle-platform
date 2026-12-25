import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { licensedPartnersPath } from "@/lib/applications/presentation";
import type { HiringRule } from "@/lib/dal/hiring-rules";
import { applyFormMessages } from "@/lib/i18n/messages/worker/apply-form";

// The direct-hiring rule of the candidate's current country for the vacancy's country (FR-Q5 AC7): the rule and its notice
// in a named region, and where it is not plainly allowed the way to licensed recruitment partners for that corridor. The
// candidate reads these headings, not the console's labels for staff; where hiring is allowed, only the notice.
export function HiringRuleNotice({ lang, hiringRule }: { lang: string; hiringRule: HiringRule }) {
  const { rule, notice, source, destination } = hiringRule;
  const t = applyFormMessages(lang).hiringRules;
  return (
    <section aria-label={t.region}>
      <Notice tone={rule === "blocked" ? "warning" : "info"}>
        {rule === "allowed" ? <p>{notice}</p> : (
          <>
            <p className="font-semibold">{t.headings[rule]}</p>
            <p className="mt-1">{notice}</p>
          </>
        )}
        {rule === "allowed" ? null : (
          <p className="mt-2">
            <TextLink href={licensedPartnersPath(lang, source, destination)}>{t.findLicensedPartners}</TextLink>
          </p>
        )}
      </Notice>
    </section>
  );
}
