"use client";

import { useEffect, useRef, useState } from "react";
import { Spinner } from "@/components/feedback/spinner";
import { toastNetworkError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { Notice } from "@/components/forms/notice";
import { textLinkVariants } from "@/components/forms/text-link";
import { accountMessages } from "@/lib/i18n/messages/auth/account";
import { errorMessages } from "@/lib/i18n/messages/common/errors";
import { useLang } from "@/lib/i18n/use-lang";
import type { ResendAnswer } from "@/lib/pending-email";
import { isRedirectError } from "@/lib/redirect-error";
import { cn } from "@/lib/utils";

type CheckEmailPanelProps = {
  initialCooldown: number;
  resend: () => Promise<ResendAnswer>;
  changeAddress: () => Promise<void>;
};

type Outcome = { tone: "info" | "error"; text: string } | null;

// The seconds until the next email may be asked for. The end is kept as a time, not counted down, so that a background tab
// that was paused is right again when it wakes. The timer runs only while there is something to count.
function useCooldown(initial: number) {
  const end = useRef(0);
  const [remaining, setRemaining] = useState(initial);
  useEffect(() => {
    end.current = Date.now() + initial * 1000;
  }, [initial]);
  const counting = remaining > 0;
  useEffect(() => {
    if (!counting) return;
    const timer = setInterval(() => setRemaining(Math.max(0, Math.ceil((end.current - Date.now()) / 1000))), 250);
    return () => clearInterval(timer);
  }, [counting]);
  function restart(seconds: number) {
    end.current = Date.now() + seconds * 1000;
    setRemaining(seconds);
  }
  return { remaining, restart };
}

// What the page after sign-up and after a password reset request shows under its text (which names the masked address): a Resend
// button that needs no address and shows its cooldown, and a way back to the form. The button stays focusable while it waits
// (aria-disabled), so the cooldown can be read from the keyboard; the result is announced in a polite live region.
export function CheckEmailPanel({ initialCooldown, resend, changeAddress }: CheckEmailPanelProps) {
  const lang = useLang();
  const t = accountMessages(lang).checkEmail;
  const { remaining, restart } = useCooldown(initialCooldown);
  const [sending, setSending] = useState(false);
  const [outcome, setOutcome] = useState<Outcome>(null);
  const waiting = remaining > 0;

  async function onResend() {
    if (waiting || sending) return;
    setSending(true);
    setOutcome(null);
    try {
      const result = await resend();
      restart(result.cooldown);
      if (result.message) setOutcome({ tone: "error", text: result.message });
      else if (result.sent) setOutcome({ tone: "info", text: t.sentAgain });
    } catch (error) {
      if (isRedirectError(error)) return;
      setOutcome({ tone: "error", text: errorMessages(lang).genericFailure });
      toastNetworkError(t.couldNotSend);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="grid gap-5">
      <div role="status" aria-live="polite" className="sr-only">
        {outcome?.text}
      </div>
      {outcome ? (
        <Notice tone={outcome.tone} aria-hidden>
          {outcome.text}
        </Notice>
      ) : null}
      <FormButton fullWidth
        type="button"
        aria-disabled={waiting || sending || undefined}
        aria-busy={sending || undefined}
        onClick={onResend}
        className={
          waiting
            ? "cursor-not-allowed opacity-60 hover:bg-primary hover:shadow-xs active:bg-primary"
            : sending
              ? "cursor-progress"
              : undefined
        }
      >
        {sending ? <Spinner /> : null}
        {sending ? t.sending : waiting ? t.resendIn(remaining) : t.resend}
      </FormButton>
      <p className="text-center text-small text-muted-foreground">{t.spam}</p>
      <form action={changeAddress} className="grid">
        <button type="submit" className={cn("cursor-pointer", textLinkVariants({ tone: "primary", standalone: "center" }))}>
          {t.differentAddress}
        </button>
      </form>
    </div>
  );
}
