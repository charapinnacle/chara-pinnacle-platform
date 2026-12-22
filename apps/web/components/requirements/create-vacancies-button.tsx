"use client";

import { useRef, useState } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { useActionCall } from "@/components/feedback/use-action-call";
import { FormButton } from "@/components/forms/form-button";
import { createRequirementVacancies } from "@/lib/actions/requirements";
import { requirementVacancyTexts } from "@/lib/i18n/messages/network/requirement-vacancies";
import { useLang } from "@/lib/i18n/use-lang";
import type { RequirementTarget } from "@/lib/validation/requirement-status-input";

type CreateVacanciesButtonProps = { slug: string; target: RequirementTarget; linked: number; occupations: number };

// Copies the open requirement into one draft vacancy per occupation (FR-M1 AC10). When vacancies were copied before, a
// dialog asks first, since every call adds further drafts; the call names the number of linked vacancies the page
// showed, so a confirmation for an older list is refused. The success toast counts what the database created.
export function CreateVacanciesButton({ slug, target, linked, occupations }: CreateVacanciesButtonProps) {
  const t = requirementVacancyTexts(useLang());
  const [asking, setAsking] = useState(false);
  const created = useRef<number | null>(null);
  const call = useActionCall(t.failure);
  const close = () => setAsking(false);

  function create() {
    created.current = null;
    call.run(
      async () => {
        const result = await createRequirementVacancies(slug, target, linked);
        if (result.created === undefined) return result;
        created.current = result.created;
        return { silent: true };
      },
      "",
      () => {
        close();
        if (created.current !== null) toast({ title: t.created(created.current) });
      },
    );
  }

  return (
    <>
      <FormButton
        type="button"
        className="w-auto"
        busy={call.pending && !asking}
        disabled={call.pending}
        onClick={linked > 0 ? () => setAsking(true) : create}
      >
        {t.button}
      </FormButton>
      <ModalDialog open={asking} onClose={close} title={t.askTitle}>
        <p className="text-body leading-relaxed">{t.more(linked, occupations)}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={close}>
            {t.cancel}
          </FormButton>
          <FormButton type="button" busy={call.pending} onClick={create}>
            {t.create}
          </FormButton>
        </div>
      </ModalDialog>
    </>
  );
}
