import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-files";

export default {
  bytes: (size: string) => `${size} بايت`,
  kilobytes: (size: string) => `${size} كيلوبايت`,
  megabytes: (size: string) => `${size} ميغابايت`,
  byteCount: (count: number) => `${count} بايت`,
  enterTitle: "أدخل عنوانًا.",
  titleTooLong: (max: number) => `يمكن أن يتكون العنوان من ${max} حرفًا كحد أقصى.`,
  titleOneLine: "يجب أن يكون العنوان سطرًا واحدًا من نص عادي.",
  validDate: "اختر تاريخًا صالحًا.",
  chooseType: "اختر نوعًا.",
  chooseFile: "اختر ملفًا.",
  fileEmpty: "الملف فارغ.",
  fileTooLarge: "حجم الملف أكبر من 15 ميغابايت.",
  fileType: "اختر ملف PDF أو JPG أو PNG.",
  rateLimited: "تم فتح عدد كبير جدًا من المستندات في وقت قصير. انتظر دقيقة ثم حاول مرة أخرى.",
} satisfies Translation<typeof en>;
