import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-actions";

export default {
  checkValue: "Patikrinkite šią reikšmę.",
  notAllowed: "Jums neleidžiama kurti ar redaguoti šios įmonės darbo skelbimų.",
  notFound: "Šio darbo skelbimo rasti nepavyko.",
  filled: "Užimtas darbo skelbimas yra galutinis, jo keisti negalima.",
  tooManyChanges: "Šiandien atlikta per daug pakeitimų. Bandykite dar kartą rytoj.",
  salaryTerms: "Įvedę atlyginimą, pasirinkite valiutą ir mokėjimo laikotarpį.",
  changedElsewhere: "Šį darbo skelbimą pakeitė kitas asmuo, įkelkite puslapį iš naujo.",
  changedElsewhereNow: (status: string) => `Šį darbo skelbimą pakeitė kitas asmuo, įkelkite puslapį iš naujo. Dabartinė būsena: ${status}.`,
  limitReached: "Pasiektas jūsų plano aktyvių darbo skelbimų limitas. Kad atsirastų vietos, pristabdykite arba uždarykite darbo skelbimą.",
  allowanceUsed: "Visi jūsų plano nemokami darbo skelbimai jau paskelbti. Norėdami skelbti daugiau, pasirinkite aukštesnį planą.",
  statusNotAllowed: "Jums neleidžiama keisti šio darbo skelbimo būsenos.",
} satisfies Translation<typeof en>;
