import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-geographies";

export default {
  servedQuestion: {
    recruitment_company: "Kurioms šalims įdarbinate?",
    staffing_company: "Kurioms šalims tiekiate darbuotojus?",
  },
  servedDescription: {
    recruitment_company: "Šalys, kuriose įdarbinate darbuotojus pas darbdavius.",
    staffing_company: "Šalys, kuriose tiekiate darbuotojus darbdaviams.",
  },
  servedRequired: {
    recruitment_company: "Pasirinkite bent vieną šalį, kuriai įdarbinate.",
    staffing_company: "Pasirinkite bent vieną šalį, kuriai tiekiate darbuotojus.",
  },
  sourcesRequired: "Pasirinkite bent vieną šalį, iš kurios pritraukiate darbuotojų.",
  countriesFromList: "Pasirinkite šalis iš sąrašo.",
  failureTitle: "Nepavyko išsaugoti jūsų šalių",
  countryPlaceholder: "Įveskite šalį",
  noMatchingCountry: "Atitinkančių šalių nėra",
  noCountries: "Dar nepasirinkta jokių šalių.",
  saved: "Šalys išsaugotos",
  basedIn: "Kur įsikūrusi jūsų įmonė?",
  fromCompanyDetails: "Iš jūsų įmonės duomenų.",
  sourcesQuestion: "Iš kur pritraukiate darbuotojų?",
  sourcesDescription: "Šalys, iš kurių kilę jūsų darbuotojai.",
  countriesStep: "Šalys",
  overPlan: (used: number, limit: number, plan: string) =>
    `Aptarnaujamos šalys: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")} pagal jūsų planą „${plan}“.`,
  overUnnamedPlan: (used: number, limit: number) =>
    `Aptarnaujamos šalys: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")} pagal jūsų planą.`,
  notEnforced:
    "Plano limitai dar netaikomi, todėl šias šalis galite išsaugoti. Kai jie bus taikomi, negalėsite pridėti šalies, kol neatitiksite savo plano. <link>Palyginti planus</link>",
  saving: "Išsaugoma...",
  continue: "Tęsti",
  save: "Išsaugoti šalis",
  licencePrompt: (country: string) => `Šalis: ${country}. Atsakymams į darbo užsakymus reikalinga licencija. Pridėti licenciją dabar?`,
  addLicence: (country: string) => `Pridėti licenciją<sr> (šalis: ${country})</sr>`,
  later: (country: string) => `Vėliau<sr> (licencija, šalis: ${country})</sr>`,
  releaseOff: "Įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių registracija šiuo metu neatidaryta.",
  suspended: "Ši organizacija sustabdyta, todėl jos šalių keisti negalima.",
} satisfies Translation<typeof en>;
