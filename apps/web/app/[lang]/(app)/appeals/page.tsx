import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { notFound } from "next/navigation";
import { decisionSubject } from "@/components/appeals/appeal-state";
import { EmptyState } from "@/components/feedback/empty-state";
import { StatusBadge } from "@/components/feedback/status-badge";
import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { listMyAppeals } from "@/lib/dal/appeals";
import { isReleased } from "@/lib/dal/release";
import { requireUser } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { appealMessages } from "@/lib/i18n/messages/moderation/appeals";
import { appealPath } from "@/lib/routes";
import { appealStatusTones } from "@/lib/validation/appeal";

export async function generateMetadata({ params }: PageProps<"/[lang]/appeals">): Promise<Metadata> {
  return { title: appealMessages((await params).lang).listTitle, robots: { index: false } };
}

// The moderation decisions on the user's organisations that can be appealed and the appeals lodged (FR-S1, DSA Art. 20),
// newest first. Every member reads them; owners and admins appeal from the decision. Release 2a only.
export default async function AppealsPage({ params }: PageProps<"/[lang]/appeals">) {
  const { lang } = await params;
  await requireUser(lang);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const decisions = await listMyAppeals();
  const locale = asLocale(lang);
  const t = appealMessages(locale);

  return (
    <div className="grid w-full gap-section">
      <PageHeader title={t.listTitle} description={t.listDescription} />
      {decisions.length === 0 ? (
        <EmptyState icon={Scale} title={t.emptyTitle} description={t.emptyDescription} />
      ) : (
        <ul className="grid gap-3">
          {decisions.map((decision) => (
            <Card as="li" key={decision.id} className="gap-1">
              <TextLink href={appealPath(lang, decision.id)} className="wrap-anywhere">
                {decisionSubject(decision, locale)}
              </TextLink>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted-foreground">
                {decision.appeal ? (
                  <StatusBadge status={appealStatusTones[decision.appeal.status]}>{t.statuses[decision.appeal.status]}</StatusBadge>
                ) : decision.canAppeal ? (
                  <StatusBadge status="info">{t.canBeAppealedUntil(formatDate(decision.appealUntil, locale))}</StatusBadge>
                ) : null}
                <span>
                  {[decision.organizationName, t.decidedOn(formatDate(decision.decidedAt, locale)), decision.inEffect ? null : t.noLongerInEffect]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </p>
            </Card>
          ))}
        </ul>
      )}
    </div>
  );
}
