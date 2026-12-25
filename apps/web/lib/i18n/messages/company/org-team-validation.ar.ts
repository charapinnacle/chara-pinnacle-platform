import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-team-validation";

export default {
  invitationAccounts: { employer: "حساب صاحب عمل", recruitment_company: "حساب شركة استقدام", staffing_company: "حساب شركة توريد عمالة" },
  companyTypeCannotJoin: "هذه الدعوة لنوع من حسابات الشركات يختلف عن نوع حسابك. استخدم بريدًا إلكترونيًا مختلفًا.",
  workerCannotJoin: {
    employer: "لا يمكن قبول هذه الدعوة إلا بحساب صاحب عمل. استخدم بريدًا إلكترونيًا مختلفًا.",
    recruitment_company: "لا يمكن قبول هذه الدعوة إلا بحساب شركة استقدام. استخدم بريدًا إلكترونيًا مختلفًا.",
    staffing_company: "لا يمكن قبول هذه الدعوة إلا بحساب شركة توريد عمالة. استخدم بريدًا إلكترونيًا مختلفًا.",
  },
  chooseRole: "اختر دورًا.",
  chooseOwner: "اختر من سيصبح المالك.",
  memberLimit: (limit: number) => `الحد الأقصى لأعضاء الفريق في باقتك: ${limit}. قم بترقية الباقة لدعوة المزيد.`,
  memberLimitReached: "بلغت باقتك الحد الأقصى لأعضاء الفريق. قم بترقية الباقة لدعوة المزيد.",
} satisfies Translation<typeof en>;
