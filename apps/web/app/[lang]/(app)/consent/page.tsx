import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ConsentForm } from "@/components/consent/consent-form";
import { Card, CardHeader } from "@/components/layout/card";
import { acceptReconsents } from "@/lib/actions/consents";
import { getPendingReconsents } from "@/lib/dal/legal";
import { requireUser } from "@/lib/dal/session";
import { consentMessages } from "@/lib/i18n/messages/auth/consents";
import { consentReturnPath } from "@/lib/safe-next";

export async function generateMetadata({ params }: PageProps<"/[lang]/consent">): Promise<Metadata> {
  return { title: consentMessages((await params).lang).updatedTitle };
}

export default async function ConsentPage({
  params,
  searchParams,
}: PageProps<"/[lang]/consent">) {
  const { lang } = await params;
  const { next } = await searchParams;
  await requireUser(lang, { consentGate: false });

  const nextPath = typeof next === "string" ? next : "";
  const pending = await getPendingReconsents();
  if (pending.length === 0) redirect(consentReturnPath(lang, nextPath));
  const t = consentMessages(lang);

  return (
    <div className="grid flex-1 place-items-center">
      <Card elevated padding="lg" className="w-full max-w-md gap-5 rounded-card">
        <CardHeader>
          <h1 className="text-h2 text-balance">{t.changedHeading}</h1>
          <p className="text-small text-pretty text-muted-foreground">{t.changedLead}</p>
        </CardHeader>
        <ConsentForm
          documents={pending}
          attestationWording={null}
          submitLabel={t.acceptAndContinue}
          onAccept={acceptReconsents.bind(null, nextPath)}
        />
      </Card>
    </div>
  );
}
