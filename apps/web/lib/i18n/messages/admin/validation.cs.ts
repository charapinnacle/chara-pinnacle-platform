import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseRole: "Vyberte roli.",
  searchTooShort: "Zadejte alespoň 3 znaky.",
  atMost: (count: number) => `Použijte nejvýše ${count} znaků.`,
  atLeast: (count: number) => `Použijte alespoň ${count} znaků.`,
  enterReason: "Zadejte důvod.",
  reasonTooShort: "Uveďte důvod o délce alespoň 10 znaků.",
  reasonTooLong: (count: number) => `Důvod může mít nejvýše ${count} znaků.`,
  invalidUserId: "Zadejte platné ID uživatele.",
  dateFormat: "Zadejte datum ve tvaru rok-měsíc-den.",
  startAfterEnd: "Datum začátku nesmí být pozdější než datum konce.",
  atMostDays: (days: number) => `Zvolte nejvýše ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
  choosePeriod: "Vyberte období.",
  endAfterToday: "Datum konce nesmí být pozdější než dnešek.",
  slugFormat: "Použijte malá písmena, číslice a jednotlivé spojovníky.",
  titleLength: "Zadejte název o délce 3 až 200 znaků.",
  enterBody: "Zadejte text dokumentu.",
  bodyTooLong: "Text může mít nejvýše 200 000 znaků.",
  changeSummaryLength: "Popište změnu v rozsahu 10 až 1000 znaků.",
  confirmIdentity: "Potvrďte, že jste ověřili totožnost této osoby.",
} satisfies Translation<typeof en>;
