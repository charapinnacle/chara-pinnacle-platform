import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";
import lt from "#translations/network/job-order-labels.lt";
import ar from "#translations/network/job-order-labels.ar";
import pl from "#translations/network/job-order-labels.pl";
import cs from "#translations/network/job-order-labels.cs";
import de from "#translations/network/job-order-labels.de";

// The words of a job order that the job order pages, the eligibility panel and the partner's lists share: the employer that
// withholds its name, the number of responses, why a partner sees only the title, and the count of the list.
export const en = {
  companyNotNamed: "Company not named",
  fewerThanResponses: (count: number) => `Fewer than ${formatCount(count, "en")} responses`,
  responses: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "response", other: "responses" })}`,
  reasons: {
    servedCountryMissing: (country: string) => `Add ${country} to the countries you serve to see this job order.`,
    editCountries: "Edit the countries you serve",
    occupationMissing: "List one of the occupations of this job order in your workforce profile to see it.",
    editOccupations: "Edit the occupations you list",
    planRequired: "Job orders are shown in full on a paid partner plan.",
    choosePlan: "Choose a plan",
  },
  shown: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "job order", other: "job orders" })} shown`,
  shownMore: (count: number) =>
    `${formatCount(count, "en")} ${plural("en", count, { one: "job order", other: "job orders" })} shown, more on the next page`,
};

export const jobOrderLabels = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./job-order-labels.lt"),
  ar: () => import("./job-order-labels.ar"),
  pl: () => import("./job-order-labels.pl"),
  cs: () => import("./job-order-labels.cs"),
  de: () => import("./job-order-labels.de"),
});
