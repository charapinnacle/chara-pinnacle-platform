import { defineMessages } from "@/lib/i18n/messages";
import lt from "#translations/network/job-order-errors.lt";
import ar from "#translations/network/job-order-errors.ar";
import pl from "#translations/network/job-order-errors.pl";
import cs from "#translations/network/job-order-errors.cs";
import de from "#translations/network/job-order-errors.de";

// The titles of the error pages of the job order routes, which are client components and import only these.
export const en = {
  jobOrders: "The job orders could not be loaded",
  jobOrder: "The job order could not be loaded",
  responseForm: "The response form could not be loaded",
  page: "The page could not be loaded",
};

export const jobOrderErrorMessages = defineMessages(en, { lt, ar, pl, cs, de }, {
  lt: () => import("./job-order-errors.lt"),
  ar: () => import("./job-order-errors.ar"),
  pl: () => import("./job-order-errors.pl"),
  cs: () => import("./job-order-errors.cs"),
  de: () => import("./job-order-errors.de"),
});
