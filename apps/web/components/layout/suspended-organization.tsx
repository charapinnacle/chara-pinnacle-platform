import { Suspense } from "react";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { PageHeader } from "@/components/layout/page-header";
import { isReleased } from "@/lib/dal/release";
import type { Locale } from "@/lib/i18n/locale";
import { suspendedMessages } from "@/lib/i18n/messages/moderation/suspended";
import { requestLang } from "@/lib/i18n/server";
import { appealsPath } from "@/lib/routes";

type Subject = keyof ReturnType<typeof suspendedMessages>["subjects"];

// While release 2a is on, the suspension can be appealed from its decision page (FR-S1); before it the page stays as in
// Phase 1. Read in its own boundary, so the notice never waits for it.
async function AppealLink({ lang }: { lang: Locale }) {
  if (!(await isReleased("release_partner_directories"))) return null;
  return (
    <p>
      <TextLink href={appealsPath(lang)}>{suspendedMessages(lang).seeDecision}</TextLink>
    </p>
  );
}

export async function SuspendedOrganization({ title, subject = "applicants" }: { title?: string; subject?: Subject }) {
  const lang = await requestLang();
  const t = suspendedMessages(lang);
  return (
    <div className="grid w-full max-w-3xl gap-4">
      <PageHeader title={title ?? t.applicantsTitle} />
      <Notice tone="error" role="alert">
        {t.subjects[subject]}
      </Notice>
      <Suspense fallback={null}>
        <AppealLink lang={lang} />
      </Suspense>
    </div>
  );
}
