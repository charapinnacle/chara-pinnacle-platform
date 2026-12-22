import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-decisions";

export default {
  verbs: { shortlisted: "Įtraukti į trumpąjį sąrašą", selected: "Pasirinkti", declined: "Atmesti" },
  verbWithPartner: {
    shortlisted: (partner: string) => `Įtraukti partnerį „${partner}“ į trumpąjį sąrašą`,
    selected: (partner: string) => `Pasirinkti partnerį „${partner}“`,
    declined: (partner: string) => `Atmesti partnerį „${partner}“`,
  },
  titles: {
    shortlisted: (partner: string) => `Įtraukti partnerį „${partner}“ į trumpąjį sąrašą?`,
    selected: (partner: string) => `Pasirinkti partnerį „${partner}“?`,
    declined: (partner: string) => `Atmesti partnerio „${partner}“ atsakymą?`,
  },
  done: { shortlisted: "Atsakymas įtrauktas į trumpąjį sąrašą", selected: "Partneris pasirinktas", declined: "Atsakymas atmestas" },
  confirm: {
    shortlisted: (partner: string) =>
      `Partneriui „${partner}“ bus pranešta, kad įtraukėte jį į trumpąjį sąrašą, ir jis matys jūsų įmonės pavadinimą. Vėliau galėsite jį pasirinkti arba atmesti.`,
    selected: (partner: string) =>
      `Partneriui „${partner}“ bus pranešta, kad jį pasirinkote, ir jis galės pateikti kandidatus šiam poreikiui. Pasirinkimas yra galutinis.`,
    declined: (partner: string) => `Partneriui „${partner}“ bus pranešta, kad atmetėte jo atsakymą. Atmetimas yra galutinis.`,
  },
  notAPartyAgreement: `${BRAND_NAME} nėra jūsų susitarimo ar jokio mokėjimo su šiuo partneriu šalis.`,
  allowSubmissions: "Leisti teikti kandidatus",
  closeSubmissions: "Uždaryti kandidatų pateikimą",
  allowSubmissionsFrom: (partner: string) => `Leisti partneriui „${partner}“ teikti kandidatus`,
  closeSubmissionsFor: (partner: string) => `Uždaryti kandidatų pateikimą partneriui „${partner}“`,
  submissionsAllowed: "Kandidatų pateikimas leistas",
  submissionsClosed: "Kandidatų pateikimas uždarytas",
  submissionsNotChanged: "Kandidatų pateikimo nustatymas nepakeistas",
  decisionNotSaved: "Sprendimas neišsaugotas",
  noteLabel: "Pastaba partneriui",
  noteDescription: (count: string) => `Neprivaloma. Šią pastabą matys tik partneris. ${count}.`,
  cancel: "Atšaukti",
  withdraw: "Atšaukti atsakymą",
  withdrawTitle: "Atšaukti šį atsakymą?",
  withdrawText:
    "Darbdavys matys, kad atsakymą atšaukėte. Tai galutinis veiksmas: atsakymas vis tiek įskaičiuojamas į šio mėnesio atsakymus, o jūsų įmonė nebegalės dar kartą atsakyti į šį darbo užsakymą.",
  reasonLabel: "Priežastis (neprivaloma)",
  reasonDescription: (count: string) => `Priežastį perskaitys darbdavys. ${count}.`,
  notWithdrawn: "Atsakymas neatšauktas",
  withdrawn: "Atsakymas atšauktas",
  toleranceHeading: "Kiek darbuotojų partneriai gali pasiūlyti",
  toleranceText: (maximum: number) =>
    `Šiuo metu partneriai gali pasiūlyti iki ${formatCount(maximum, "lt")} ${plural("lt", maximum, { one: "darbuotojo", few: "darbuotojų", many: "darbuotojo", other: "darbuotojų" })}. Leiskite keliais procentais daugiau, nei reikia, jei partneris gali pasiūlyti papildomų darbuotojų pasitraukusiems pakeisti.`,
  toleranceLabel: "Procentai virš reikiamo darbuotojų skaičiaus",
  toleranceDescription: "Sveikasis skaičius nuo 0 iki 100.",
  saveTolerance: "Išsaugoti leistiną viršijimą",
  toleranceNotSaved: "Leistinas viršijimas neišsaugotas",
  toleranceSaved: "Leistinas viršijimas išsaugotas",
  nothingChanged: "Niekas nepakeista",
  eligibilityNotChecked: "Nepavyko patikrinti, ar jūsų įmonė gali atsakyti",
} satisfies Translation<typeof en>;
