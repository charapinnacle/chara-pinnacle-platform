import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-presentation";

export default {
  sentStatus: { pending: "Laukiama darbuotojo atsakymo", accepted: "Priimta", declined: "Atmesta", expired: "Neatsakyta", withdrawn: "Atsiimta" },
  receivedStatus: { pending: "Laukia jūsų atsakymo", accepted: "Priimta", declined: "Atmesta", expired: "Nebegalioja", withdrawn: "Įmonė atsiėmė" },
  receivedNextSteps: {
    pending: "Priimkite, kad pasidalytumėte savo vardu ir pavarde su šia įmone ir pradėtumėte pokalbį, arba atmeskite.",
    accepted: "Pasidalijote savo vardu ir pavarde su šia įmone. Tęskite pokalbyje.",
    declined: "Atmetėte. Ši įmonė negalės su jumis susisiekti 90 dienų.",
    expired: "Neatsakėte per 30 dienų, todėl užklausa uždaryta. Niekuo nepasidalyta.",
    withdrawn: "Įmonė atsiėmė šią užklausą. Niekuo nepasidalyta.",
  },
  sentNextSteps: {
    pending: "Darbuotojas nusprendžia, ar pasidalyti su jumis savo vardu ir pavarde. Kol užklausa laukia, galite ją atsiimti.",
    accepted: "Darbuotojas pasidalijo su jumis savo vardu ir pavarde. Tęskite pokalbyje.",
    declined: (again: string) => `Darbuotojas atmetė užklausą. ${again}`,
    expired: (days: number, again: string) =>
      `Darbuotojas neatsakė per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}. ${again}`,
    withdrawn: (again: string) => `Atsiėmėte šią užklausą. ${again}`,
  },
  askAgainFrom: (date: string) => `Jūsų organizacija galės siųsti šiam darbuotojui naują užklausą nuo ${date}.`,
  askAgainNow: "Naują užklausą galite siųsti per darbuotojų paiešką.",
  withdrawConfirm: (again: string) => `Darbuotojas nebegalės į ją atsakyti. To atšaukti negalima. ${again}`,
  refusals: {
    declinedRecently: "Šis darbuotojas per pastarąsias 90 dienų atmetė jūsų organizacijos užklausą.",
    alreadyAccepted: "Šis darbuotojas jau priėmė jūsų organizacijos užklausą. Tęskite skiltyje „Žinutės“.",
    sentRecently: "Jūsų organizacija per pastarąsias 30 dienų jau siuntė šiam darbuotojui užklausą.",
    perDay: "Jūsų organizacija šiandien išnaudojo visas kontakto užklausas. Bandykite dar kartą rytoj.",
    tooManyChanges: "Per daug pakeitimų per trumpą laiką. Bandykite dar kartą vėliau.",
    directHiringBlocked: "Tiesioginis įdarbinimas iš šio darbuotojo šalies į paskirties šalį neleidžiamas, todėl užklausos išsiųsti negalima.",
    licensedPartnerRequired:
      "Įdarbinant iš šio darbuotojo šalies į paskirties šalį reikia licencijuoto įdarbinimo partnerio, todėl jūsų organizacija negali tiesiogiai susisiekti su darbuotoju.",
    notVisible: "Šis darbuotojas darbuotojų paieškoje nebėra matomas.",
    jobNotOpen: "Darbo skelbimas nebeaktyvus. Pasirinkite kitą arba siųskite užklausą be darbo skelbimo.",
    notInPlan: "Darbuotojų paieška įtraukta į mokamus planus.",
    findWorkersOff: "Darbuotojų paieška šiuo metu neprieinama.",
    noLongerWaitingForYou: "Ši užklausa nebelaukia jūsų atsakymo.",
    notAvailable: "Ši užklausa nepasiekiama.",
    noLongerWaitingForWorker: "Ši užklausa nebelaukia darbuotojo atsakymo.",
  },
} satisfies Translation<typeof en>;
