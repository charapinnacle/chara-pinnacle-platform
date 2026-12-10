"use client";

import { useRouter } from "next/navigation";
import { toast } from "@/components/feedback/toast-store";
import { TextLink } from "@/components/forms/text-link";
import { CodeForm } from "@/components/mfa/code-form";
import { verifyEnrolment } from "@/lib/actions/mfa";
import type { Enrolment } from "@/lib/dal/mfa";
import { BRAND_NAME } from "@/lib/brand";

type EnrolmentFormProps = { enrolment: Enrolment; next?: string };

// The official listings, so nobody picks a paid look-alike from a store search. A new tab keeps this page, and the QR
// code of this enrolment, open behind the store.
const FREE_APPS = [
  { label: "Google Authenticator for iPhone", href: "https://apps.apple.com/app/google-authenticator/id388497605" },
  {
    label: "Google Authenticator for Android",
    href: "https://play.google.com/store/apps/details?id=com.google.android.apps.authenticator2",
  },
  { label: "Microsoft Authenticator for iPhone", href: "https://apps.apple.com/app/microsoft-authenticator/id983156458" },
  { label: "Microsoft Authenticator for Android", href: "https://play.google.com/store/apps/details?id=com.azure.authenticator" },
] as const;

export function EnrolmentForm({ enrolment, next }: EnrolmentFormProps) {
  const router = useRouter();
  return (
    <div className="grid gap-6">
      <div className="grid gap-1.5 text-body">
        <p id="mfa-free-apps" className="text-muted-foreground">
          No authenticator app yet? Get a free one:
        </p>
        <ul aria-labelledby="mfa-free-apps" className="grid">
          {FREE_APPS.map((app) => (
            <li key={app.href}>
              <TextLink standalone href={app.href} target="_blank" rel="noopener noreferrer" prefetch={false}>
                {app.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
      {/* A plain img: next/image writes a style attribute, which the CSP blocks (style-src-attr), and a data URL has
          nothing to optimise. */}
      <picture className="mx-auto">
        <img
          src={enrolment.qrCode}
          alt={`QR code to add ${BRAND_NAME} to your authenticator app. If you cannot scan it, use the setup key below.`}
          width={200}
          height={200}
          className="block rounded-lg border bg-white p-2"
        />
      </picture>
      <div className="grid gap-1.5 text-body">
        <p className="text-muted-foreground">Setup key, if you cannot scan the code</p>
        <code className="rounded-lg border bg-muted px-3 py-2 font-mono text-small break-all select-all">
          {enrolment.secret}
        </code>
      </div>
      <CodeForm
        id={`mfa-code-${enrolment.factorId}`}
        description={`Enter the 6-digit code that your authenticator app shows for ${BRAND_NAME}.`}
        submitLabel="Verify and continue"
        busyLabel="Verifying..."
        failureTitle="Could not verify the code"
        devices={[{ id: enrolment.factorId, name: "" }]}
        onSubmit={(values) => verifyEnrolment({ ...values, next })}
        onResult={(result) => {
          if (!result.added) return;
          toast({ title: "Backup device added" });
          router.refresh();
        }}
      />
    </div>
  );
}
