"use client";

import { ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { Fragment } from "react";
import { toast } from "@/components/feedback/toast-store";
import { TextLink } from "@/components/forms/text-link";
import { CodeForm } from "@/components/mfa/code-form";
import { verifyEnrolment } from "@/lib/actions/mfa";
import type { Enrolment } from "@/lib/dal/mfa";
import { BRAND_NAME } from "@/lib/brand";
import { mfaMessages } from "@/lib/i18n/messages/auth/mfa";
import { useLang } from "@/lib/i18n/use-lang";

type EnrolmentFormProps = { enrolment: Enrolment; next?: string };

// The official listings, so nobody picks a paid look-alike from a store search. A new tab keeps this page, and the QR
// code of this enrolment, open behind the store.
const FREE_APPS = [
  {
    name: "Google Authenticator",
    iPhone: "https://apps.apple.com/app/google-authenticator/id388497605",
    Android: "https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2",
  },
  {
    name: "Microsoft Authenticator",
    iPhone: "https://apps.apple.com/app/microsoft-authenticator/id983156458",
    Android: "https://play.google.com/store/apps/details?id=com.azure.authenticator",
  },
] as const;

// The QR code on a grey panel beside the three steps once the card is wide enough (a container query, as the same form
// sits in cards of different widths), one above the other on a phone.
export function EnrolmentForm({ enrolment, next }: EnrolmentFormProps) {
  const router = useRouter();
  const t = mfaMessages(useLang());
  return (
    <div className="@container">
      <div className="grid gap-6 @xl:grid-cols-[13rem_minmax(0,1fr)] @xl:gap-8">
        <div className="grid content-center justify-items-center gap-2 rounded-xl bg-muted p-5">
          {/* A plain img: next/image writes a style attribute, which the CSP blocks (style-src-attr), and a data URL has
              nothing to optimise. */}
          <picture>
            <img
              src={enrolment.qrCode}
              alt={t.qrAlt(BRAND_NAME)}
              width={168}
              height={168}
              className="block rounded-lg bg-white p-2"
            />
          </picture>
          <details className="group w-full text-small">
            <summary className="mx-auto flex min-h-11 w-fit cursor-pointer items-center gap-1.5 font-medium">
              {t.cantScan}
              <ChevronDown aria-hidden className="size-4 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <div className="grid gap-1.5 pb-1 text-center">
              <p className="text-muted-foreground">{t.setupKey}</p>
              <code className="rounded-md border bg-card px-2.5 py-2 font-mono break-all select-all">{enrolment.secret}</code>
            </div>
          </details>
        </div>
        <div className="grid content-start gap-6">
          <ol className="grid list-decimal gap-3 ps-5 text-body marker:text-muted-foreground">
            <li>
              {t.installApp}
              <span className="mt-1 grid gap-0.5 text-small text-muted-foreground">
                {FREE_APPS.map((app) => (
                  <span key={app.name}>
                    {app.name}:{" "}
                    {(["iPhone", "Android"] as const).map((store, index) => (
                      <Fragment key={store}>
                        {index > 0 ? ", " : null}
                        <TextLink href={app[store]} target="_blank" rel="noopener noreferrer" prefetch={false}>
                          <span className="sr-only">{t.appFor(app.name)}</span>
                          {store}
                          <span className="sr-only">{t.opensInNewTab}</span>
                        </TextLink>
                      </Fragment>
                    ))}
                  </span>
                ))}
              </span>
            </li>
            <li>{t.scan}</li>
            <li>{t.enterCode}</li>
          </ol>
          <CodeForm
            id={`mfa-code-${enrolment.factorId}`}
            description={t.shownUnder(BRAND_NAME)}
            submitLabel={t.verifyAndContinue}
            busyLabel={t.verifying}
            failureTitle={t.couldNotVerify}
            devices={[{ id: enrolment.factorId, name: "" }]}
            onSubmit={(values) => verifyEnrolment({ ...values, next })}
            onResult={(result) => {
              if (!result.added) return;
              toast({ title: t.backupAdded });
              router.refresh();
            }}
          />
        </div>
      </div>
    </div>
  );
}
