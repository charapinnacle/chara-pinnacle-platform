import { redirect } from "next/navigation";
import { analyticsCsv, analyticsFileName, analyticsPeriods, shownMetric } from "@/lib/analytics/presentation";
import { exportAnalytics, getAnalyticsAccess, type AnalyticsExportRefusal } from "@/lib/dal/analytics";
import { getCountries, getOccupations } from "@/lib/dal/reference";
import { isReleased } from "@/lib/dal/release";
import { requireOrgRole } from "@/lib/dal/session";
import { asLocale, type Locale } from "@/lib/i18n/locale";
import { insightsAnalyticsMessages } from "@/lib/i18n/messages/company/insights-analytics";
import { analyticsPath } from "@/lib/routes";
import { slugSchema } from "@/lib/validation/team";

// The export button shows the text of a refusal, so it is in the language of the page.
function refusal(refused: AnalyticsExportRefusal, lang: Locale): Response {
  const t = insightsAnalyticsMessages(lang).exportRefusals;
  return refused === "not_in_plan" ? new Response(t.notInPlan, { status: 403 }) : new Response(t.notFound, { status: 404 });
}

// The sign-in, consent and two-step pages send a person back to the address they came from, and for a POST that is this
// one: it leads to the page, where the download button is.
export async function GET(_request: Request, { params }: RouteContext<"/[lang]/org/[slug]/analytics/export">) {
  const { lang, slug } = await params;
  if (!slugSchema.safeParse(slug).success) return refusal("not_found", asLocale(lang));
  redirect(analyticsPath(lang, slug));
}

// The CSV of one period (FR-R6 AC9, AC10). It is a POST because the database writes an audit row.
export async function POST(request: Request, { params }: RouteContext<"/[lang]/org/[slug]/analytics/export">) {
  const { lang: rawLang, slug } = await params;
  const lang = asLocale(rawLang);
  const form = await request.formData().catch(() => null);
  const period = analyticsPeriods.find((option) => option === form?.get("period"));
  if (!slugSchema.safeParse(slug).success || !period || !(await isReleased("release_partner_directories"))) {
    return refusal("not_found", lang);
  }
  const { organization } = await requireOrgRole(lang, slug, "member", { mfa: false, hideFromOutsiders: true, partner: "either" });
  if (organization.suspended) return refusal("not_found", lang);

  const result = await exportAnalytics(organization.id, period);
  if ("refusal" in result) return refusal(result.refusal, lang);
  const [{ fewerThan }, countries, occupations] = await Promise.all([getAnalyticsAccess(organization.id), getCountries(lang), getOccupations()]);
  const figures = result.figures.filter((figure) => shownMetric(organization.type, figure.metric));
  const csv = analyticsCsv(
    figures,
    {
      countries: new Map(countries.map(({ code, name }) => [code, name])),
      occupations: new Map(occupations.map(({ code, label }) => [code, label])),
      fewerThan,
    },
    lang,
  );
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="${analyticsFileName(organization.slug, period)}"`,
      "cache-control": "no-store",
    },
  });
}
