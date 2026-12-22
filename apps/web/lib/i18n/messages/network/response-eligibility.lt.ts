import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-eligibility";

export default {
  heading: "Ar galite atsakyti",
  responded: "Jūsų įmonė atsakė į šį darbo užsakymą.",
  seeResponse: "Žiūrėti savo atsakymą",
  canRespondUsage: (used: number, limit: number) =>
    `Galite atsakyti: šį mėnesį panaudota atsakymų – ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
  canRespond: "Galite atsakyti į šį darbo užsakymą.",
  offerUpTo: (count: number) =>
    `Galite pasiūlyti iki ${formatCount(count, "lt")} ${plural("lt", count, { one: "darbuotojo", few: "darbuotojų", many: "darbuotojo", other: "darbuotojų" })}.`,
  respond: "Atsakyti",
  usedThisMonth: (used: number, limit: number) =>
    `Šį mėnesį panaudojote atsakymų: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}.`,
  countRestarts: (date: string) => `Skaičiavimas vėl prasidės ${date}.`,
  commitmentOwner: "Kad jūsų įmonė galėtų atsakyti, jos savininkas turi priimti įsipareigojimą „moka darbdavys“.",
  plan: "Norint atsakyti į darbo užsakymus, reikia mokamo partnerio plano.",
  choosePlan: "Pasirinkti planą",
  ownersChoosePlan: "Planą pasirenka jūsų įmonės savininkai ir administratoriai.",
  licence: (country: string) => `Norint atsakyti į šį darbo užsakymą, reikia licencijos šiai šaliai: ${country}.`,
  addLicence: "Pridėti licenciją",
  ownersAddLicences: "Licencijas darbuotojų profilyje prideda jūsų įmonės savininkai ir administratoriai.",
  cannotRespond: "Jūsų įmonė šiuo metu negali atsakyti į šį darbo užsakymą.",
  notOpen: "Į šį darbo užsakymą šiuo metu negalima atsakyti.",
} satisfies Translation<typeof en>;
