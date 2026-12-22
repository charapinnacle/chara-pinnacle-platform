import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-inbox";

export default {
  messages: "الرسائل",
  conversation: "المحادثة",
  workerDescription: "محادثاتك مع أصحاب العمل، الأحدث أولًا.",
  organizationDescription: "محادثات مؤسستك، الأحدث أولًا. يقرؤها جميع الأعضاء ويكتبون فيها.",
  filterLabel: "التصفية حسب السياق",
  all: "الكل",
  filters: {
    application: "طلبات التوظيف",
    candidate_submission: "الترشيحات",
    requirement_invitation: "الدعوات",
    partner_response: "العروض",
    contact_request: "طلبات التواصل",
    inquiry: "الاستفسارات",
    partner_inquiry: "استفسارات الشركاء",
  },
  emptyFilter: {
    application: "لا توجد محادثات حول طلبات التوظيف",
    candidate_submission: "لا توجد محادثات حول الترشيحات",
    requirement_invitation: "لا توجد محادثات حول الدعوات",
    partner_response: "لا توجد محادثات حول العروض",
    contact_request: "لا توجد محادثات حول طلبات التواصل",
    inquiry: "لا توجد محادثات حول الاستفسارات",
    partner_inquiry: "لا توجد محادثات حول استفسارات الشركاء",
  },
  noMore: "لا توجد محادثات أخرى",
  backToNewest: "العودة إلى أحدث المحادثات",
  showAll: "عرض كل المحادثات",
  noneYet: "لا توجد محادثات بعد",
  start: {
    worker: "تبدأ المحادثة عندما يكتب إليك صاحب عمل بشأن أحد طلبات توظيفك أو ترشيح وافقت عليه، أو عندما تكتب إليه من هناك.",
    employer: "تبدأ المحادثة عندما يختار فريقك أو الطرف الآخر «مراسلة» في طلب توظيف أو ترشيح موافَق عليه أو دعوة مقبولة أو عرض.",
    partner: "تبدأ المحادثة عندما يختار فريقك أو صاحب العمل «مراسلة» في دعوة قبلتها أو عرض أرسلته، أو عندما ترسل شركة استفسارًا.",
  },
  older: "محادثات أقدم",
  submitCandidate: "تقديم مرشح",
  reportFee: "الإبلاغ عن طلب رسوم",
} satisfies Translation<typeof en>;
