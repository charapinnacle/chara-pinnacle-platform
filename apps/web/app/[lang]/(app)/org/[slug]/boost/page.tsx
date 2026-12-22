import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaymentsUnavailableNotice } from "@/components/billing/payments-unavailable-notice";
import { BoostButton } from "@/components/boosts/boost-button";
import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { Card, CardFooter, CardHeader } from "@/components/layout/card";
import { PageHeader } from "@/components/layout/page-header";
import { organizationCrumb } from "@/lib/app/navigation";
import { boostPriceLine } from "@/lib/boosts/presentation";
import { paymentsAvailable } from "@/lib/dal/billing";
import { getBoostStatus, listBoostProducts } from "@/lib/dal/boosts";
import { getPartnerReview } from "@/lib/dal/partner-review";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { formatDate } from "@/lib/i18n/format";
import { asLocale } from "@/lib/i18n/locale";
import { insightsBoostMessages } from "@/lib/i18n/messages/company/insights-boosts";
import { rich } from "@/lib/i18n/rich";
import { RANKING_PATH } from "@/lib/public/navigation";

export async function generateMetadata({ params }: PageProps<"/[lang]/org/[slug]/boost">): Promise<Metadata> {
  return { title: insightsBoostMessages((await params).lang).title, robots: { index: false } };
}

// A recruitment or staffing company buys paid visibility for its profile in its directory (ARCHITECTURE.md section 10.1):
// the products of its own type, each a one-time payment, and the boost that runs now with its end. The owner and the
// admins buy at aal2 once the profile is listed; a member reads the state. A boost bought while one runs starts at its
// end. The page exists while release 2a and the boosts are on.
export default async function BoostPage({ params }: PageProps<"/[lang]/org/[slug]/boost">) {
  const { lang: rawLang, slug } = await params;
  const lang = asLocale(rawLang);
  const t = insightsBoostMessages(lang);
  const { organization } = await requireOrgRole(lang, slug, "member", { hideFromOutsiders: true, partner: true });
  const [directories, boosts] = await Promise.all([isReleased("release_partner_directories"), isReleased("release_boosts")]);
  if (!directories || !boosts) notFound();
  const [products, status, review, payable] = await Promise.all([
    listBoostProducts(organization.type),
    getBoostStatus(organization.id),
    getPartnerReview(organization.id),
    paymentsAvailable(),
  ]);
  const listed = review !== null && review.listedAt !== null && review.status !== "declined";
  const canBuy = organization.role !== "member" && listed && !organization.suspended && payable;

  return (
    <div className="grid w-full max-w-3xl gap-section">
      <PageHeader
        title={t.title}
        description={organization.displayName}
        breadcrumb={<Breadcrumbs items={[organizationCrumb(lang, organization), { label: t.title }]} />}
      />

      <section aria-labelledby="boost-status-heading" className="grid gap-3">
        <h2 id="boost-status-heading" className="text-h2">
          {t.currentBoost}
        </h2>
        {status ? (
          <p className="text-body">
            {rich((status.running ? t.boostedUntil : t.paidUntil)(formatDate(status.endsAt, lang)), {
              time: (chunk) => <time dateTime={status.endsAt}>{chunk}</time>,
            })}
          </p>
        ) : (
          <p className="text-body text-muted-foreground">{t.notBoosted}</p>
        )}
        <p className="text-small text-muted-foreground">
          {rich(t.howItShows, { link: (chunk) => <TextLink href={`/${lang}/${RANKING_PATH}`}>{chunk}</TextLink> })}
        </p>
      </section>

      <section aria-labelledby="boost-products-heading" className="grid gap-3">
        <h2 id="boost-products-heading" className="text-h2">
          {t.boosts}
        </h2>
        {!payable ? (
          <PaymentsUnavailableNotice lang={lang} what={t.paymentsLater} />
        ) : !listed ? (
          <Notice tone="info" role="status">
            {t.refusals.notListed}
          </Notice>
        ) : organization.role === "member" ? (
          <Notice tone="info" role="status">
            {t.membersCannotBuy}
          </Notice>
        ) : status ? (
          <p className="text-body text-muted-foreground">{t.startsAfterCurrent}</p>
        ) : null}
        <ul className="grid gap-3">
          {products.map((product) => (
            <Card as="li" key={product.sku} className="gap-1">
              <CardHeader>
                <h3 className="font-medium">{t.days(product.days)}</h3>
                <p className="text-small text-muted-foreground">{boostPriceLine(product, lang)}</p>
              </CardHeader>
              {canBuy ? (
                <CardFooter>
                  <BoostButton slug={slug} sku={product.sku} days={product.days} />
                </CardFooter>
              ) : null}
            </Card>
          ))}
        </ul>
        <p className="text-small text-muted-foreground">{t.vatNote}</p>
      </section>
    </div>
  );
}
