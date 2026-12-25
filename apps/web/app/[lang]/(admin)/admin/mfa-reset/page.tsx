import type { Metadata } from "next";
import * as z from "zod";
import { MfaResetForm } from "@/components/admin/mfa-reset-form";
import { PageHeader } from "@/components/layout/page-header";
import { Section } from "@/components/layout/section";
import { requirePlatformRole } from "@/lib/dal/session";
import { mfaResetMessages } from "@/lib/i18n/messages/admin/mfa-reset";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/mfa-reset">): Promise<Metadata> {
  const { lang } = await params;
  return { title: mfaResetMessages(lang).title, robots: { index: false } };
}

export default async function MfaResetPage({ params, searchParams }: PageProps<"/[lang]/admin/mfa-reset">) {
  const [{ lang }, { user }] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["admin"]);
  const t = mfaResetMessages(lang);
  const userId = z.uuid().safeParse(user);

  return (
    <div className="grid gap-page">
      <PageHeader title={t.title} />
      <Section id="reset" title={t.sectionTitle} description={t.sectionDescription}>
        <MfaResetForm userId={userId.success ? userId.data : ""} />
      </Section>
    </div>
  );
}
