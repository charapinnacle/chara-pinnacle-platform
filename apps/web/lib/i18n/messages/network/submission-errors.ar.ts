import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-errors";

export default {
  requirementCandidates: "تعذّر تحميل المرشحين",
  newSubmission: "تعذّر تحميل نموذج الترشيح",
  partnerCandidates: "تعذّر تحميل مرشحيك",
  request: "تعذّر تحميل طلب الترشيح هذا",
  requests: "تعذّر تحميل طلبات الترشيح الخاصة بك",
} satisfies Translation<typeof en>;
