import type { Metadata } from "next";
import { TextLink } from "@/components/forms/text-link";
import { LinkButton } from "@/components/layout/link-button";
import { ContentPage, ContentSection } from "@/components/public/content-page";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { infoPagesMessages } from "@/lib/i18n/messages/public/info-pages";
import { rich } from "@/lib/i18n/rich";
import { complaintPath, reportPath } from "@/lib/routes";
import { staticPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/trust-safety">): Promise<Metadata> {
  return staticPageMetadata("trustSafety", (await params).lang);
}

export default async function TrustSafetyPage({ params }: PageProps<"/[lang]/trust-safety">) {
  const { lang } = await params;
  const t = infoPagesMessages(lang).trustSafety;
  const { links, documents } = navigationMessages(lang);
  const reports = [
    { kind: "job", label: t.reportJob },
    { kind: "company", label: t.reportCompany },
    { kind: "profile", label: t.reportProfile },
    { kind: "content", label: t.reportContent },
  ] as const;
  const rules = [
    { slug: "terms-of-service", label: links.terms },
    { slug: "platform-rules", label: documents.platformRules },
    { slug: "acceptable-use-policy", label: documents.acceptableUsePolicy },
    { slug: "complaints-and-dispute-process", label: documents.complaintsAndDisputeProcess },
  ];
  return (
    <ContentPage title={t.title} lead={t.lead}>
      <ContentSection heading={t.payingHeading}>
        <p>{t.paying}</p>
      </ContentSection>
      <ContentSection heading={t.documentsHeading}>
        <p>{t.documents}</p>
      </ContentSection>
      <ContentSection heading={t.moderatedHeading}>
        <p>{t.moderated}</p>
      </ContentSection>
      <ContentSection heading={t.reportingHeading}>
        <p>{t.reporting}</p>
        <div className="flex flex-wrap gap-3">
          {reports.map(({ kind, label }) => (
            <LinkButton key={kind} variant="secondary" href={reportPath(lang, kind)}>
              {label}
            </LinkButton>
          ))}
        </div>
        <p>{rich(t.myReports, { link: (chunk) => <TextLink href={`/${lang}/reports`}>{chunk}</TextLink> })}</p>
      </ContentSection>
      <ContentSection heading={t.rulesHeading}>
        <p>{t.rules}</p>
        <div className="flex flex-wrap gap-3">
          <LinkButton variant="secondary" href={complaintPath(lang)}>
            {t.makeComplaint}
          </LinkButton>
        </div>
        <ul className="grid gap-1">
          {rules.map(({ slug, label }) => (
            <li key={slug}>
              <TextLink href={`/${lang}/legal/${slug}`}>{label}</TextLink>
            </li>
          ))}
        </ul>
      </ContentSection>
    </ContentPage>
  );
}
