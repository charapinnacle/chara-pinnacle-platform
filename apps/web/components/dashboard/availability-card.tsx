import { TextLink } from "@/components/forms/text-link";
import { Card } from "@/components/layout/card";
import { formatDate } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/locale";
import { dashboardWorkerMessages } from "@/lib/i18n/messages/company/dashboard-worker";
import type { Passport } from "@/lib/dal/passport";

type AvailabilityCardProps = { lang: Locale; availability: Passport["availability"]; availableFrom: Passport["availableFrom"] };

function availabilityText({ lang, availability, availableFrom }: AvailabilityCardProps): string {
  const t = dashboardWorkerMessages(lang);
  if (availability === "now") return t.availableNow;
  if (availability === "from_date" && availableFrom) return t.availableFrom(formatDate(availableFrom, lang));
  if (availability === "unavailable") return t.notAvailable;
  return t.notSet;
}

// What employers read of the passport about when the worker can start, and the way to change it.
export function AvailabilityCard(props: AvailabilityCardProps) {
  const { lang, availability } = props;
  const t = dashboardWorkerMessages(lang);
  return (
    <Card as="section" aria-labelledby="availability-heading" padding="lg" elevated className="content-start gap-3">
      <h2 id="availability-heading" className="text-h2">
        {t.availability}
      </h2>
      <p className="text-body">{availabilityText(props)}</p>
      <TextLink standalone="flush" href={`/${lang}/passport#experience`} className="text-small">
        {availability ? t.changeAvailability : t.setAvailability}
      </TextLink>
    </Card>
  );
}
