import { AppealButton } from "@/components/appeals/appeal-button";
import { StatusBadge } from "@/components/feedback/status-badge";
import type { AppealableDecision } from "@/lib/dal/appeals";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { appealMessages } from "@/lib/i18n/messages/moderation/appeals";
import { appealableDecisionLabel, appealStatusTones } from "@/lib/validation/appeal";

export function decisionSubject(decision: Pick<AppealableDecision, "action" | "title" | "targetType">, lang: Locale): string {
  return `${appealableDecisionLabel(decision.action, decision.targetType, lang)}: ${decision.title}`;
}

// Where an appeal of the decision stands for the person reading it (FR-S1 AC12): under review or decided with the reasons,
// the Appeal button for an owner or admin, or why there is none (a member, the window ended, the decision was undone).
export function AppealState({ decision, lang, now = new Date() }: { decision: AppealableDecision; lang: Locale; now?: Date }) {
  const { appeal } = decision;
  const t = appealMessages(lang);
  const date = (value: string) => formatDate(value, lang);
  if (appeal) {
    return (
      <div className="grid gap-2">
        <p>
          <StatusBadge status={appealStatusTones[appeal.status]}>{t.statuses[appeal.status]}</StatusBadge>
        </p>
        {appeal.status === "open" ? (
          <p>{t.sentOn(date(appeal.lodgedAt), date(appeal.dueAt))}</p>
        ) : (
          <>
            <p>{appeal.decidedAt ? t.appealDecidedOn(date(appeal.decidedAt)) : t.appealDecided}</p>
            {appeal.reasons ? (
              <div className="grid gap-1">
                <p className="font-semibold">{t.reasonsForOutcome}</p>
                <blockquote className="border-s-2 border-border ps-3 whitespace-pre-line wrap-anywhere">{appeal.reasons}</blockquote>
              </div>
            ) : null}
          </>
        )}
        <details className="text-small">
          <summary className="cursor-pointer font-medium">{t.yourGrounds}</summary>
          <p className="mt-1 whitespace-pre-line wrap-anywhere">{appeal.grounds}</p>
        </details>
      </div>
    );
  }
  if (decision.canAppeal) {
    return (
      <div className="grid gap-2">
        <p>{t.mistake(date(decision.appealUntil))}</p>
        <div>
          <AppealButton decision={decision.id} subject={decisionSubject(decision, lang)} targetDays={decision.targetDays} />
        </div>
      </div>
    );
  }
  if (!decision.inEffect) return <p>{t.notInEffect}</p>;
  if (new Date(decision.appealUntil) < now) return <p>{t.windowEnded(date(decision.appealUntil))}</p>;
  const who = decision.targetType === "message" ? t.whoMessage : t.whoOrganisation;
  return <p>{who(decision.organizationName, date(decision.appealUntil))}</p>;
}
