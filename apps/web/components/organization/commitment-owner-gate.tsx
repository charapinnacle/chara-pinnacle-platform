"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { toast } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { LegalLink } from "@/components/forms/text-link";
import { formatDate } from "@/lib/i18n/format";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { workforceCommitmentMessages } from "@/lib/i18n/messages/network/workforce-commitment";
import { useLang } from "@/lib/i18n/use-lang";
import type { CommitmentBlock } from "@/lib/validation/commitment";

// The form (React Hook Form, the resolver and the schema) is fetched when the dialog opens, not with the dashboard.
const CommitmentForm = dynamic(() => import("@/components/organization/commitment-form").then((module) => module.CommitmentForm), {
  ssr: false,
  loading: () => <LoadingSkeleton rows={2} />,
});

type CommitmentOwnerGateProps = {
  slug: string;
  commitment: CommitmentBlock;
  title: string;
  legalSlug: string;
  reason: string;
  reasonId: string;
};

export function CommitmentOwnerGate({ slug, commitment, title, legalSlug, reason, reasonId }: CommitmentOwnerGateProps) {
  const router = useRouter();
  const lang = useLang();
  const t = workforceCommitmentMessages(lang);
  const [open, setOpen] = useState(commitment.outdated);
  const date = formatDate(commitment.publishedAt, lang);

  function accepted() {
    setOpen(false);
    toast({ title: t.accepted, description: t.acceptedDescription });
    router.refresh();
  }

  return (
    <>
      <Notice tone="warning" role="status">
        <p id={reasonId} className="font-medium">
          {reason}
        </p>
        <FormButton type="button" variant="secondary" className="mt-3 w-auto" onClick={() => setOpen(true)}>
          {t.reviewAndAccept}
        </FormButton>
      </Notice>
      <ModalDialog
        open={open}
        onClose={() => setOpen(false)}
        title={commitment.outdated ? t.changedTitle : t.acceptTitle}
      >
        <div className="grid gap-2 text-body leading-relaxed">
          <p className="text-small text-muted-foreground">
            {(commitment.isDraft ? t.metaDraft : t.meta)(title, commitment.version, date)}
          </p>
          {commitment.outdated ? (
            <p>
              <span className="font-medium">{t.whatChanged}</span> {commitment.changeSummary}
            </p>
          ) : null}
          <p>{t.untilAccepted}</p>
          <LegalLink lang={lang} slug={legalSlug} newTabLabel={t.fullTextOf(title)} standalone>
            {formsMessages(lang).readFullText}
          </LegalLink>
        </div>
        {open ? <CommitmentForm slug={slug} version={commitment.version} onAccepted={accepted} /> : null}
        <FormButton type="button" variant="secondary" className="w-auto justify-self-start" onClick={() => setOpen(false)}>
          {t.notNow}
        </FormButton>
      </ModalDialog>
    </>
  );
}
