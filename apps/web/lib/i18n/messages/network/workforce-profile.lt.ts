import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-profile";

export default {
  title: "Darbo jėgos profilis",
  description:
    "Darbdaviai ir darbo užsakymai jus pasiekia pagal šalis, kuriose veikiate, ir tai, ką siūlote. Kai jūsų įmonė bus įtraukta į sąrašą, visi tai matys jūsų profilyje.",
  previewLink: "Peržiūrėti viešą profilį",
  boostLink: "Iškelti profilį",
  sections: {
    whereYouServe: "Kur veikiate",
    whatYouOffer: "Ką siūlote",
    licences: "Licencijos",
    recruitingCapacity: "Įdarbinimo pajėgumai",
    availableWorkforce: "Prieinama darbo jėga",
    standardTerms: "Standartinės sąlygos",
    trackRecord: "Veiklos rezultatai",
  },
  whereYouServeDescription: "Iš kur kilę jūsų darbuotojai ir kur juos įdarbinate.",
  offerRecruitDescription: "Profesijos, kurių darbuotojus įdarbinate, ir jūsų darbo būdas.",
  offerSupplyDescription: "Profesijos, kurių darbuotojus tiekiate, ir jūsų darbo būdas.",
  licencesRecruitDescription: `Licencija ar registracija, kurią turite kiekvienai šaliai, kurioje įdarbinate. Kol tikrinimas dar neprieinamas, ją mato tik ${BRAND_NAME} darbuotojai.`,
  licencesSupplyDescription: `Licencija ar registracija, kurią turite kiekvienai šaliai, kurioje tiekiate darbuotojus. Kol tikrinimas dar neprieinamas, ją mato tik ${BRAND_NAME} darbuotojai.`,
  availabilityRecruitDescription: (days: number) =>
    `Kandidatai, kuriuos galite pasiūlyti ir įdarbinti, pagal profesiją ir kilmės šalį. Prisijungę naudotojai mato kiekvieną įrašą, patvirtintą per pastarąsias ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}.`,
  availabilitySupplyDescription: (days: number) =>
    `Jūsų įdarbinti darbuotojai, kuriuos galite tiekti, pagal profesiją ir kilmės šalį. Prisijungę naudotojai mato kiekvieną įrašą, patvirtintą per pastarąsias ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}.`,
  termsDescription: "Mokestis, kurį paprastai taikote, rodomas jūsų viešame profilyje. Kiekviename atsakyme į darbo užsakymą nurodomas atskiras mokestis.",
  recordDescription: "Ką jūsų įmonė jau nuveikė – rodoma jūsų viešame profilyje taip, kaip nurodėte.",
  terms: {
    occupations: "Profesijos",
    industries: "Sektoriai",
    languages: "Kalbos",
    recruitmentType: "Įdarbinimo tipas",
    supplyType: "Tiekimo tipas",
    staffingTypes: "Įdarbinimo formos",
    companySize: "Įmonės dydis",
    yearFounded: "Įkūrimo metai",
  },
  notGiven: "Dar nenurodyta.",
  noTerms: "Standartinės sąlygos nenurodytos",
  noRecord: "Veiklos rezultatai nenurodyti",
  hires: (count: number) => `Įdarbinimai per ${BRAND_NAME}: ${formatCount(count, "lt")}`,
  hiresNote: `(skaičiuoja ${BRAND_NAME} pagal darbdavių pasirinktus atsakymus)`,
  previewTitle: "Profilio peržiūra",
  previewPublic: "Peržiūra – tai jūsų viešas profilis. <link>Atidaryti viešą puslapį</link>",
  previewNotPublic: "Peržiūra – profilis neviešas. Darbdaviai ir lankytojai jį matys, kai jūsų įmonė bus įtraukta į sąrašą.",
  backToProfile: "Atgal į darbo jėgos profilį",
} satisfies Translation<typeof en>;
