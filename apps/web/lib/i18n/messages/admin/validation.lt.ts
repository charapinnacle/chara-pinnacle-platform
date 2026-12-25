import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseRole: "Pasirinkite vaidmenį.",
  searchTooShort: "Įveskite bent 3 simbolius.",
  atMost: (count: number) => `Naudokite ne daugiau kaip ${count} simb.`,
  atLeast: (count: number) => `Naudokite bent ${count} simb.`,
  enterReason: "Nurodykite priežastį.",
  reasonTooShort: "Nurodykite bent 10 simbolių priežastį.",
  reasonTooLong: (count: number) => `Priežastis gali būti ne ilgesnė nei ${count} simb.`,
  invalidUserId: "Įveskite galiojantį naudotojo ID.",
  dateFormat: "Įveskite datą formatu metai-mėnuo-diena.",
  startAfterEnd: "Pradžios data negali būti vėlesnė už pabaigos datą.",
  atMostDays: (days: number) =>
    `Pasirinkite ne daugiau kaip ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}.`,
  choosePeriod: "Pasirinkite laikotarpį.",
  endAfterToday: "Pabaigos data negali būti vėlesnė už šiandieną.",
  slugFormat: "Naudokite mažąsias raides, skaitmenis ir pavienius brūkšnelius.",
  titleLength: "Įveskite pavadinimą nuo 3 iki 200 simbolių.",
  enterBody: "Įveskite dokumento tekstą.",
  bodyTooLong: "Tekste gali būti ne daugiau kaip 200 000 simbolių.",
  changeSummaryLength: "Aprašykite pakeitimą nuo 10 iki 1000 simbolių.",
  confirmIdentity: "Patvirtinkite, kad patikrinote šio asmens tapatybę.",
} satisfies Translation<typeof en>;
