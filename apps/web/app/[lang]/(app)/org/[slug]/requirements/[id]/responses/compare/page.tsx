import { Inbox } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EmptyState } from "@/components/feedback/empty-state";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHeader } from "@/components/layout/page-header";
import { SuspendedOrganization } from "@/components/layout/suspended-organization";
import { ResponseComparison } from "@/components/responses/response-comparison";
import { organizationCrumb } from "@/lib/app/navigation";
import { getCountries, getLanguages } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { getRequirement } from "@/lib/dal/requirements";
import { compareResponses, getResponseTerms, listResponseDocuments } from "@/lib/dal/responses";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { responseLabels } from "@/lib/i18n/messages/network/response-labels";
import { responsePageMessages } from "@/lib/i18n/messages/network/response-pages";
import { responseViewMessages } from "@/lib/i18n/messages/network/response-view";
import { rich } from "@/lib/i18n/rich";
import {
  requirementInvitationsPath,
  requirementPartnersPath,
  requirementPath,
  requirementResponsePath,
  requirementResponsesPath,
  requirementsPath,
} from "@/lib/routes";
import { requirementIdSchema } from "@/lib/validation/requirement";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/responses/compare">): Promise<Metadata> {
  return { title: responsePageMessages((await params).lang).compareResponses, robots: { index: false } };
}

// The responses to one requirement side by side (FR-O3 steps Compare and Decide, AC1, AC2, AC10, AC11), for every member
// of the employer while release 2b is on: one column per response that is not withdrawn, the withdrawn ones listed below.
// Owners and admins (at aal2, as on every organisation page) shortlist, select or decline while the requirement is open
// or paused; members compare only. The agreement and any payment stay outside the platform (decision 3.4).
export default async function ResponseComparisonPage({ params }: PageProps<"/[lang]/org/[slug]/requirements/[id]/responses/compare">) {
  const { lang: langParam, slug, id } = await params;
  const lang = asLocale(langParam);
  const t = responsePageMessages(lang);
  const view = responseViewMessages(lang);
  if (!(await isReleased("release_job_orders"))) notFound();
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: "either" });
  if (organization.type !== "employer") notFound();
  if (organization.suspended) return <SuspendedOrganization title={t.compareResponses} subject="workforce requirements" />;
  const parsedId = requirementIdSchema.safeParse(id);
  if (!parsedId.success) notFound();
  const requirement = await getRequirement(organization.id, parsedId.data);
  if (!requirement) notFound();
  const [responses, countries, languages] = await Promise.all([
    compareResponses(organization.id, requirement.id),
    getCountries(lang),
    getLanguages(lang),
  ]);
  const live = responses.filter((response) => response.status !== "withdrawn");
  const withdrawn = responses.filter((response) => response.status === "withdrawn");
  const documents =
    live.length > 0 ? await listResponseDocuments({ responseIds: live.map((response) => response.id) }).catch(() => null) : [];
  const terms = await getResponseTerms(live.map((response) => response.id));
  const decidable = requirement.status === "open" || requirement.status === "paused";
  const canDecide = organization.role !== "member" && decidable;

  return (
    <div className="grid w-full gap-section">
      <PageHeader
        title={t.compareResponses}
        breadcrumb={
          <Breadcrumbs
            items={[
              organizationCrumb(lang, organization),
              { label: t.requirements, href: requirementsPath(lang, slug) },
              { label: requirement.title, href: requirementPath(lang, slug, requirement.id) },
              { label: t.responses, href: requirementResponsesPath(lang, slug, requirement.id) },
              { label: t.compare },
            ]}
          />
        }
      >
        <p className="max-w-[65ch] text-body leading-relaxed text-muted-foreground">{t.compareIntro(requirement.title)}</p>
      </PageHeader>

      {live.length === 0 ? (
        <EmptyState icon={Inbox} title={view.noResponses} description={t.compareEmpty}>
          <span className="flex flex-wrap justify-center gap-x-6">
            <TextLink standalone href={requirementPartnersPath(lang, slug, requirement.id)}>
              {view.invitePartners}
            </TextLink>
            <TextLink standalone href={requirementInvitationsPath(lang, slug, requirement.id)}>
              {view.seeInvitations}
            </TextLink>
            <TextLink standalone href={requirementPath(lang, slug, requirement.id)}>
              {view.seeStatus}
            </TextLink>
          </span>
        </EmptyState>
      ) : (
        <>
          {!decidable ? (
            <Notice tone="info" role="status">
              {t.notDecidable[requirement.status]}
            </Notice>
          ) : organization.role === "member" ? (
            <Notice tone="info" role="note">
              {t.membersCompare}
            </Notice>
          ) : null}
          <ResponseComparison
            lang={lang}
            slug={slug}
            requirementId={requirement.id}
            responses={live}
            documents={documents}
            countryNames={new Map(countries.map(({ code, name }) => [code, name]))}
            canDecide={canDecide}
            terms={terms}
            languageNames={new Map(languages.map(({ code, name }) => [code, name]))}
          />
          <Notice tone="info" role="note">
            {responseLabels(lang).notAPartyEmployer}
          </Notice>
        </>
      )}

      {withdrawn.length > 0 ? (
        <section aria-labelledby="withdrawn-responses-heading" className="grid gap-3">
          <h2 id="withdrawn-responses-heading" className="text-h2">
            {view.withdrawn}
          </h2>
          <ul className="grid gap-2">
            {withdrawn.map((response) => (
              <li key={response.id} className="text-body">
                <TextLink href={requirementResponsePath(lang, slug, requirement.id, response.id)}>{response.partnerName}</TextLink>
                {" · "}
                {response.withdrawnAt
                  ? rich(view.withdrawnOn(formatDate(response.withdrawnAt, lang)), {
                      time: (chunk) => <time dateTime={response.withdrawnAt ?? undefined}>{chunk}</time>,
                    })
                  : view.withdrawn}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
