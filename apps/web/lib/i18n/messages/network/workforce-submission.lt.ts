import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-submission";

export default {
  candidateEmailRequired: "Įveskite kandidato el. pašto adresą.",
  candidateEmailInvalid: "Įveskite galiojantį el. pašto adresą, pavyzdžiui, name@example.com.",
  candidateEmailTooLong: "El. pašto adresas negali būti ilgesnis nei 254 simboliai.",
  noteTooLong: (max: number) => `Pastaba negali būti ilgesnė nei ${formatCount(max, "lt")} simbolių.`,
  shareConsentRequired: "Patvirtinkite, kad sutinkate bendrinti savo profilį ir pasirinktus dokumentus.",
  documentsAtMost: (max: number) =>
    `Pasirinkite ne daugiau kaip ${formatCount(max, "lt")} ${plural("lt", max, { one: "dokumentą", few: "dokumentus", many: "dokumento", other: "dokumentų" })}`,
} satisfies Translation<typeof en>;
