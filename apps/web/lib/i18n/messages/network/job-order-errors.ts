import { defineMessages } from "@/lib/i18n/messages";

// The titles of the error pages of the job order routes, which are client components and import only these.
export const en = {
  jobOrders: "The job orders could not be loaded",
  jobOrder: "The job order could not be loaded",
  responseForm: "The response form could not be loaded",
  page: "The page could not be loaded",
};

export const jobOrderErrorMessages = await defineMessages(en, {
  lt: () => import("./job-order-errors.lt"),
  ar: () => import("./job-order-errors.ar"),
  pl: () => import("./job-order-errors.pl"),
  cs: () => import("./job-order-errors.cs"),
  de: () => import("./job-order-errors.de"),
});
