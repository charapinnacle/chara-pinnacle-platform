"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { FormErrorSummary } from "@/components/forms/form-error-summary";
import { TextareaField } from "@/components/forms/form-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { decideReport, moveReport } from "@/lib/actions/admin-reports";
import { characterCount } from "@/lib/i18n/character-count";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { reportDecisionMessages } from "@/lib/i18n/messages/admin/report-decision";
import { useLang } from "@/lib/i18n/use-lang";
import { characters } from "@/lib/utils";
import { moderationFormSchemaIn, type ModerationForm } from "@/lib/validation/admin";
import { decisionOfOption, type ReportDecisionOption } from "@/lib/validation/report";

// What the decision is about, as the dialog names it (FR-S1 AC10): the kind and title of the target and its organisation,
// and the title of the dialog that hides it.
export type DecisionTarget = { kind: string; title: string; organization: string | null; hideTitle: string };

type ReportDecisionProps = {
  id: number;
  status: "new" | "in_review";
  // In review by another administrator: putting it in review again takes it over, to read and decide it.
  takeOver?: boolean;
  reference: string;
  signedIn: boolean;
  target: DecisionTarget;
  // The decisions of FR-S1 (moderation_decide), while release 2a is on; before it, none, and the Phase 1 moves close the
  // report.
  decisions: readonly ReportDecisionOption[];
  // Mark actioned with a note (admin_set_report_status): a report about a candidate or a page, or any report before
  // release 2a.
  closeWithNote: boolean;
  // Dismiss with a note (admin_set_report_status), before release 2a.
  dismissWithNote: boolean;
};

type Move = "in_review" | "actioned" | "dismissed";

type Choice = Move | ReportDecisionOption;

const REASONS_MAX = 2000;

function isMove(choice: Choice): choice is Move {
  return choice === "in_review" || choice === "actioned" || choice === "dismissed";
}

// An action that changes the target: the affected party is sent the reasons.
function acts(choice: Choice): boolean {
  return choice === "hide" || choice === "suspend_organization";
}

const NOTE_ID = "report-note";

function audience(t: ReturnType<typeof reportDecisionMessages>, choice: Choice, signedIn: boolean, reference: string): string {
  if (choice === "in_review") return t.inReviewAudience;
  const reporter = signedIn ? t.reporterReads(reference) : t.reporterVisitor;
  return acts(choice) ? `${t.affectedAudience} ${reporter}` : reporter;
}

export function ReportDecision({ id, status, takeOver = false, reference, signedIn, target, decisions, closeWithNote, dismissWithNote }: ReportDecisionProps) {
  const [choice, setChoice] = useState<Choice | null>(null);
  const t = reportDecisionMessages(useLang());
  const buttons: Choice[] = [
    ...(status === "new" || takeOver ? (["in_review"] as const) : []),
    ...decisions,
    ...(dismissWithNote ? (["dismissed"] as const) : []),
    ...(closeWithNote ? (["actioned"] as const) : []),
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {buttons.map((button) => (
        <FormButton
          key={button}
          type="button"
          variant={acts(button) ? "destructive" : button === "actioned" ? "primary" : "secondary"}
          className="w-full sm:w-auto"
          onClick={() => setChoice(button)}
        >
          {t.words[button].open}
        </FormButton>
      ))}
      <ModalDialog open={choice !== null} onClose={() => setChoice(null)} title={choice === "hide" ? target.hideTitle : choice ? t.words[choice].title : ""}>
        {choice ? (
          <DecisionForm id={id} choice={choice} reference={reference} signedIn={signedIn} target={target} onClose={() => setChoice(null)} />
        ) : null}
      </ModalDialog>
    </div>
  );
}

function DecisionForm({
  id,
  choice,
  reference,
  signedIn,
  target,
  onClose,
}: {
  id: number;
  choice: Choice;
  reference: string;
  signedIn: boolean;
  target: DecisionTarget;
  onClose: () => void;
}) {
  const router = useRouter();
  const lang = useLang();
  const t = reportDecisionMessages(lang);
  const form = useForm<ModerationForm>({
    resolver: zodResolver(moderationFormSchemaIn(lang)),
    defaultValues: { reason: "" },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit } = form;
  const { summaryRef, submit } = useServerFormSubmit(form, { failureTitle: t.failure });
  const reason = useWatch({ control, name: "reason" });
  const count = characters((reason ?? "").trim());
  const decision = !isMove(choice);

  function onSubmit(values: ModerationForm) {
    return submit(
      () => (isMove(choice) ? moveReport({ ...values, id, status: choice }) : decideReport({ ...values, id, decision: decisionOfOption[choice] })),
      (result) => {
        if (!result.done) return;
        onClose();
        toast({ title: t.words[choice].done });
        router.refresh();
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(onSubmit)}>
      {decision ? (
        <dl className="grid gap-1 text-body">
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-semibold">{target.kind}:</dt>
            <dd className="wrap-anywhere">{target.title}</dd>
          </div>
          {target.organization ? (
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-semibold">{t.organisation}:</dt>
              <dd className="wrap-anywhere">{target.organization}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}
      <FormErrorSummary form={form} summaryRef={summaryRef} ids={{ reason: NOTE_ID }} />
      <TextareaField
        control={control}
        name="reason"
        id={NOTE_ID}
        label={choice === "in_review" ? t.reason : decision ? t.statementOfReasons : t.note}
        description={`${t.reasonHint(characterCount(count, REASONS_MAX, lang))} ${audience(t, choice, signedIn, reference)}`}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <FormButton type="button" variant="secondary" onClick={onClose}>
          {adminMessages(lang).cancel}
        </FormButton>
        <FormButton type="submit" variant={acts(choice) ? "destructive" : "primary"} busy={formState.isSubmitting}>
          {t.words[choice].confirm}
        </FormButton>
      </div>
    </form>
  );
}
