import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-profile";

export default {
  title: "Įmonės profilis",
  descriptionPartner: "Darbdaviai jūsų profilyje mato rodomą pavadinimą, svetainę ir aprašymą. Juridinis pavadinimas nerodomas.",
  descriptionEmployer:
    "Kandidatai jūsų laisvose darbo vietose mato rodomą pavadinimą, šalį, sritį ir svetainę. Juridinis pavadinimas nerodomas.",
  identifierFallback: "Identifikatorius",
  noIdentifier: "Įmonės kodas ar PVM mokėtojo kodas dar neįrašytas.",
  sections: {
    logo: "Įmonės logotipas",
    details: "Įmonės duomenys",
    companyPage: "Įmonės puslapis",
    identifier: "Įmonės identifikatorius",
  },
  listedNotice: (name: string) =>
    `Pakeitus juridinį pavadinimą ar įmonės identifikatorių, įmonė „${name}“ grąžinama peržiūrai; ji lieka sąraše, kol mūsų komanda priims sprendimą. Rodomas pavadinimas, svetainė ir aprašymas pasikeičia iš karto.`,
  profileSections: "Profilio skiltys",
  onThisPage: "Šiame puslapyje",
  onlyNumber: "Rodomas tik skaičius: niekas nemato, kas seka jūsų įmonę.",
  identifierLocked: "Jo negalima keisti, kai už įmonę jau pradėtas mokėjimas.",
  youCorrectHere: "Jį pataisyti galite čia.",
  ownerCorrectsHere: "Jį taiso savininkas šiame puslapyje.",
  youRecordOnBilling: "Jį įrašyti ar pataisyti galite atsiskaitymų puslapyje.",
  ownerRecordsOnBilling: "Jį įrašo ar taiso savininkas atsiskaitymų puslapyje.",
  goToBilling: "Eiti į atsiskaitymus",
} satisfies Translation<typeof en>;
