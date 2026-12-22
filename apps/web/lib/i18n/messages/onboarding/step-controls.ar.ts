import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./step-controls";

export default {
  back: "رجوع",
  reviewChecksHeading: "ما يتحقق منه فريقنا",
  submit: {
    failureTitle: "تعذّر إرسال شركتك للمراجعة",
    submitting: "جارٍ الإرسال...",
    submitAgain: "أرسل للمراجعة مرة أخرى",
    submit: "أرسل للمراجعة",
  },
} satisfies Translation<typeof en>;
