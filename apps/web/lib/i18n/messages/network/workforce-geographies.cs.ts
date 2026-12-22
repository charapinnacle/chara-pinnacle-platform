import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-geographies";

export default {
  servedQuestion: {
    recruitment_company: "Pro které země provádíte nábor?",
    staffing_company: "Do kterých zemí poskytujete pracovníky?",
  },
  servedDescription: {
    recruitment_company: "Země, ve kterých umisťujete pracovníky k zaměstnavatelům.",
    staffing_company: "Země, ve kterých poskytujete pracovníky zaměstnavatelům.",
  },
  servedRequired: {
    recruitment_company: "Vyberte alespoň jednu zemi, pro kterou provádíte nábor.",
    staffing_company: "Vyberte alespoň jednu zemi, do které poskytujete pracovníky.",
  },
  sourcesRequired: "Vyberte alespoň jednu zemi, ze které získáváte pracovníky.",
  countriesFromList: "Vyberte země ze seznamu.",
  failureTitle: "Nepodařilo se uložit vaše země",
  countryPlaceholder: "Zadejte zemi",
  noMatchingCountry: "Žádná odpovídající země",
  noCountries: "Zatím nejsou vybrány žádné země.",
  saved: "Země uloženy",
  basedIn: "Kde sídlíte?",
  fromCompanyDetails: "Z údajů o vaší společnosti.",
  sourcesQuestion: "Odkud získáváte pracovníky?",
  sourcesDescription: "Země, ze kterých pocházejí vaši pracovníci.",
  countriesStep: "Země",
  overPlan: (used: number, limit: number, plan: string) =>
    `Obsluhované země: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ve vašem tarifu ${plan}.`,
  overUnnamedPlan: (used: number, limit: number) => `Obsluhované země: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ve vašem tarifu.`,
  notEnforced:
    "Limity tarifů se zatím neuplatňují, takže tyto země můžete uložit. Jakmile se začnou uplatňovat, nebudete moci přidat zemi, dokud nebudete v rámci svého tarifu. <link>Porovnat tarify</link>",
  saving: "Ukládání...",
  continue: "Pokračovat",
  save: "Uložit země",
  licencePrompt: (country: string) => `Země: ${country}. Nabídky na náborové zakázky vyžadují licenci. Přidat licenci teď?`,
  addLicence: (country: string) => `Přidat licenci<sr> (země: ${country})</sr>`,
  later: (country: string) => `Později<sr> (licence, země: ${country})</sr>`,
  releaseOff: "Registrace náborových společností a agentur práce teď není otevřená.",
  suspended: "Tato organizace je pozastavena, proto nelze změnit její země.",
} satisfies Translation<typeof en>;
