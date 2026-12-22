import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-fields";

export default {
  employmentTypes: { full_time: "دوام كامل", part_time: "دوام جزئي", contract: "عقد", temporary: "مؤقت", seasonal: "موسمي" },
  salaryPeriods: { hour: "بالساعة", month: "شهريًا", year: "سنويًا" },
  salaryPeriodsInline: { hour: "بالساعة", month: "شهريًا", year: "سنويًا" },
  recruitment: { local: "مرشحون محليون", international: "مرشحون دوليون", both: "مرشحون محليون ودوليون" },
} satisfies Translation<typeof en>;
