"use client";

import { useId, useState, useTransition } from "react";
import { ModalDialog } from "@/components/feedback/modal-dialog";
import { StatusBadge } from "@/components/feedback/status-badge";
import { toast, toastError, toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { SwitchControl } from "@/components/forms/switch-control";
import { LegalLink } from "@/components/forms/text-link";
import { setCardSections, setFullProfileVisibility, setWorkerVisibility } from "@/lib/actions/worker-visibility";
import type { CardSections } from "@/lib/dal/worker-visibility";
import { formatDate } from "@/lib/i18n/format";
import { formsMessages } from "@/lib/i18n/messages/common/forms";
import { passportCommonMessages } from "@/lib/i18n/messages/worker/passport-common";
import { passportFindWorkersMessages } from "@/lib/i18n/messages/worker/passport-find-workers";
import { useLang } from "@/lib/i18n/use-lang";
import { parseLegalBody } from "@/lib/public/legal-body";
import { isRedirectError } from "@/lib/redirect-error";
import { displayTitle } from "@/lib/validation/consents";

// The consent text as the legal pages render it: "## " lines as headings, the rest as paragraphs, all as text.
export function ConsentWording({ body }: { body: string }) {
  return (
    <blockquote className="grid gap-2">
      {parseLegalBody(body).map((block, index) =>
        block.kind === "heading" ? (
          <h3 key={index} className="font-semibold">
            {block.text}
          </h3>
        ) : (
          <p key={index} className="whitespace-pre-line wrap-anywhere">
            {block.text}
          </p>
        ),
      )}
    </blockquote>
  );
}

export type VisibilityConsent = { slug: string; version: number; title: string; body: string; isDraft: boolean };

type FindWorkersSectionProps = {
  optedIn: boolean;
  // Opted in, but the account is suspended or being deleted, so the card is not listed.
  hiddenByAccount: boolean;
  visibleSince: string | null;
  confirmBy: string | null;
  sections: CardSections;
  fullProfile: boolean;
  consent: VisibilityConsent | null;
};

const SECTION_KEYS: readonly (keyof CardSections)[] = ["training", "employmentHistory", "industries"];

function SectionSwitch({
  label,
  description,
  checked,
  pending,
  onToggle,
}: {
  label: string;
  description: string;
  checked: boolean;
  pending: boolean;
  onToggle: () => void;
}) {
  const labelId = useId();
  const descriptionId = useId();
  return (
    <li className="flex items-start justify-between gap-6">
      <div className="grid gap-0.5">
        <span id={labelId} className="font-medium">
          {label}
        </span>
        <p id={descriptionId} className="text-small text-muted-foreground">
          {description}
        </p>
      </div>
      <SwitchControl checked={checked} pending={pending} labelledBy={labelId} describedBy={descriptionId} onToggle={onToggle} />
    </li>
  );
}

// The opt-in of the Find Workers card on the passport (FR-Q1 AC9, AC10; NFR-C4): turning it on asks first, in a dialog
// that quotes the consent wording and links its version; turning it off takes effect at once. Once visible, the worker
// chooses the optional sections. Each switch shows the new state while its call runs and returns to the previous one when
// the call fails, with an error toast. While the yearly reminder waits, Keep my card visible confirms through the same
// dialog (AC8).
export function FindWorkersSection({
  optedIn,
  hiddenByAccount,
  visibleSince: since,
  confirmBy: due,
  sections: initialSections,
  fullProfile: initialFullProfile,
  consent,
}: FindWorkersSectionProps) {
  const lang = useLang();
  const t = passportFindWorkersMessages(lang);
  const common = passportCommonMessages(lang);
  const [visible, setVisible] = useState(optedIn);
  const [visibleSince, setVisibleSince] = useState(since);
  const [confirmBy, setConfirmBy] = useState(due);
  const [sections, setSections] = useState(initialSections);
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();
  const [sectionsPending, startSections] = useTransition();
  const [fullProfile, setFullProfile] = useState(initialFullProfile);
  const [confirmingFull, setConfirmingFull] = useState(false);
  const [fullPending, startFull] = useTransition();
  const fullLabelId = useId();
  const fullDescriptionId = useId();
  const labelId = useId();
  const descriptionId = useId();

  function turnOn() {
    if (!consent) return;
    const previous = { visible, visibleSince, confirmBy };
    const confirmation = visible;
    setConfirming(false);
    setVisible(true);
    startTransition(async () => {
      try {
        const result = await setWorkerVisibility(true, consent.version);
        if (result.message !== undefined) {
          setVisible(previous.visible);
          toastError(t.visibilityFailed, result.message);
          return;
        }
        setVisibleSince(result.visibleSince);
        setConfirmBy(null);
        toast({ title: confirmation ? t.staysOn : t.turnedOn, description: t.turnOffAnyTime });
      } catch (error) {
        if (isRedirectError(error)) return;
        setVisible(previous.visible);
        toastNetworkError(t.visibilityFailed);
      }
    });
  }

  function turnOff() {
    setVisible(false);
    startTransition(async () => {
      try {
        const result = await setWorkerVisibility(false, null);
        if (result.message !== undefined) {
          setVisible(true);
          toastError(t.visibilityFailed, result.message);
          return;
        }
        setVisibleSince(null);
        setConfirmBy(null);
        setFullProfile(false);
        toast({ title: t.turnedOff, description: t.turnedOffDescription });
      } catch (error) {
        if (isRedirectError(error)) return;
        setVisible(true);
        toastNetworkError(t.visibilityFailed);
      }
    });
  }

  function changeFullProfile(next: boolean) {
    setConfirmingFull(false);
    setFullProfile(next);
    startFull(async () => {
      try {
        const result = await setFullProfileVisibility(next);
        if (result.message !== undefined) {
          setFullProfile(!next);
          toastError(t.fullProfileFailed, result.message);
          return;
        }
        toast({
          title: next ? t.fullOn : t.fullOff,
          description: next ? t.fullOnDescription : t.fullOffDescription,
        });
      } catch (error) {
        if (isRedirectError(error)) return;
        setFullProfile(!next);
        toastNetworkError(t.fullProfileFailed);
      }
    });
  }

  function toggleSection(key: keyof CardSections) {
    const previous = sections;
    const next = { ...sections, [key]: !sections[key] };
    setSections(next);
    startSections(async () => {
      try {
        const result = await setCardSections(next);
        if (result.message !== undefined) {
          setSections(previous);
          toastError(t.sectionsFailed, result.message);
          return;
        }
        toast({ title: t.sectionsSaved });
      } catch (error) {
        if (isRedirectError(error)) return;
        setSections(previous);
        toastNetworkError(t.sectionsFailed);
      }
    });
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-start justify-between gap-6">
        <div className="grid gap-1">
          <span id={labelId} className="font-medium">
            {t.showCard}
          </span>
          <p id={descriptionId} className="text-small text-muted-foreground">
            {!visible
              ? t.notVisible
              : hiddenByAccount
                ? t.hiddenByAccount
                : visibleSince
                  ? t.visibleSince(formatDate(visibleSince, lang))
                  : t.visibleSinceToday}
          </p>
        </div>
        <SwitchControl
          checked={visible}
          pending={pending || !consent}
          labelledBy={labelId}
          describedBy={descriptionId}
          onToggle={() => {
            if (visible) turnOff();
            else setConfirming(true);
          }}
        />
      </div>
      {!consent ? <p className="text-small text-muted-foreground">{t.unavailable}</p> : null}

      {visible && confirmBy ? (
        <Notice tone="warning" role="status">
          <div className="grid gap-3">
            <p>{t.confirmBy(formatDate(confirmBy, lang))}</p>
            <FormButton type="button" className="w-auto justify-self-start" onClick={() => setConfirming(true)} disabled={pending || !consent}>
              {t.keepVisible}
            </FormButton>
          </div>
        </Notice>
      ) : null}

      {visible ? (
        <div className="grid gap-2">
          <h3 className="text-body font-medium">{t.alsoShow}</h3>
          <ul className="grid gap-3">
            {SECTION_KEYS.map((key) => (
              <SectionSwitch
                key={key}
                label={t.sections[key].label}
                description={t.sections[key].description}
                checked={sections[key]}
                pending={sectionsPending}
                onToggle={() => toggleSection(key)}
              />
            ))}
          </ul>
        </div>
      ) : null}

      {visible && !hiddenByAccount ? (
        <div className="flex items-start justify-between gap-6 border-t pt-4">
          <div className="grid gap-1">
            <span id={fullLabelId} className="font-medium">
              {t.fullLabel}
            </span>
            <p id={fullDescriptionId} className="text-small text-muted-foreground">
              {fullProfile ? t.fullOnState : t.fullOffState}
            </p>
          </div>
          <SwitchControl
            checked={fullProfile}
            pending={fullPending}
            labelledBy={fullLabelId}
            describedBy={fullDescriptionId}
            onToggle={() => {
              if (fullProfile) changeFullProfile(false);
              else setConfirmingFull(true);
            }}
          />
        </div>
      ) : null}

      <ModalDialog open={confirmingFull} onClose={() => setConfirmingFull(false)} title={t.fullDialogTitle}>
        <p className="text-body leading-relaxed">{t.fullDialogWho}</p>
        <p className="text-body leading-relaxed">{t.fullDialogLog}</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <FormButton type="button" variant="secondary" className="w-full" onClick={() => setConfirmingFull(false)}>
            {common.cancel}
          </FormButton>
          <FormButton type="button" onClick={() => changeFullProfile(true)}>
            {t.makeVisible}
          </FormButton>
        </div>
      </ModalDialog>

      {consent ? (
        <ModalDialog open={confirming} onClose={() => setConfirming(false)} title={t.showDialogTitle}>
          <p className="text-body leading-relaxed">{t.showDialogBody}</p>
          <div
            role="region"
            tabIndex={0}
            aria-label={t.consentWording}
            className="max-h-48 overflow-y-auto rounded-lg border bg-secondary p-4 text-small leading-relaxed"
          >
            <ConsentWording body={consent.body} />
          </div>
          <p className="flex flex-wrap items-center gap-2 text-small">
            <LegalLink lang={lang} slug={consent.slug} newTabLabel={formsMessages(lang).opensInNewTab}>
              {t.documentVersion(displayTitle(consent.title), consent.version)}
            </LegalLink>
            {consent.isDraft ? <StatusBadge status="warning">{t.draft}</StatusBadge> : null}
          </p>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormButton type="button" variant="secondary" className="w-full" onClick={() => setConfirming(false)}>
              {common.cancel}
            </FormButton>
            <FormButton type="button" onClick={turnOn}>
              {t.confirm}
            </FormButton>
          </div>
        </ModalDialog>
      ) : null}
    </div>
  );
}
