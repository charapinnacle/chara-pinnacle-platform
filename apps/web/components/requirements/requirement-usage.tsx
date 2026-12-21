import { UpgradePrompt } from "@/components/billing/upgrade-prompt";
import { Notice } from "@/components/forms/notice";
import { usageText, type UsagePrompt } from "@/lib/billing/limits";
import type { Locale } from "@/lib/i18n/locale";
import { billingLimitsMessages } from "@/lib/i18n/messages/company/billing-limits";
import { requirementPlanTexts } from "@/lib/i18n/messages/network/requirement-plan";

type RequirementUsageProps = {
  lang: Locale;
  organizationId: string;
  // Null while the limit does not apply (not enforced, or a plan without one): nothing is shown then.
  prompt: UsagePrompt | null;
  billingHref: string;
  // Owners and admins get the way to a higher plan; a member reads the usage only.
  canUpgrade: boolean;
};

// "2 of 3 open workforce requirements on your Basic plan" (FR-M4). At the limit the upgrade prompt of the plan limits
// (V13) takes its place, with the hint that pausing or closing a requirement makes room.
export function RequirementUsage({ lang, organizationId, prompt, billingHref, canUpgrade }: RequirementUsageProps) {
  if (!prompt) return null;
  if (prompt.used < prompt.limit) {
    const usage = usageText(prompt.limitKey, "employer", prompt.used, prompt.limit, lang);
    const t = billingLimitsMessages(lang);
    return <p className="text-small text-muted-foreground">{prompt.planName ? t.onPlan(usage, prompt.planName) : t.onYourPlan(usage)}</p>;
  }
  return (
    <Notice tone="warning" role="status">
      <UpgradePrompt organizationId={organizationId} organizationType="employer" prompt={prompt} billingHref={billingHref} canUpgrade={canUpgrade} />
      {canUpgrade && prompt.limit > 0 ? <p className="mt-1">{requirementPlanTexts(lang).makeRoom}</p> : null}
    </Notice>
  );
}
