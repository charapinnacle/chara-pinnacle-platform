import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AppealView } from "@/components/admin/appeal-view";
import { LoadingSkeleton } from "@/components/feedback/loading-skeleton";
import { getAppeal } from "@/lib/dal/admin-appeals";
import { isReleased } from "@/lib/dal/release";
import { appealsMessages } from "@/lib/i18n/messages/admin/appeals";
import { requirePlatformRole } from "@/lib/dal/session";
import { idParam } from "@/lib/validation/appeal";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/appeals/[id]">): Promise<Metadata> {
  return { title: appealsMessages((await params).lang).appeal, robots: { index: false } };
}

// Trust & Safety decide; a Platform Administrator reads the same page without the decision. Release 2a only.
export default async function AppealPage({ params }: PageProps<"/[lang]/admin/appeals/[id]">) {
  const { lang, id } = await params;
  const { roles } = await requirePlatformRole(lang, ["trust_safety", "admin"]);
  if (!(await isReleased("release_partner_directories"))) notFound();
  const appealId = idParam(id);
  // Checked before the Suspense boundary, so that an unknown id answers 404 rather than 200 with the not-found page.
  if (appealId === null || !(await getAppeal(appealId))) notFound();
  return (
    <Suspense fallback={<LoadingSkeleton rows={4} />}>
      <AppealView lang={lang} id={appealId} canAct={roles.includes("trust_safety")} />
    </Suspense>
  );
}
