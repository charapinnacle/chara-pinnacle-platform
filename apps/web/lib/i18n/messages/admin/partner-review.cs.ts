import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review";

export default {
  infoSteps: {
    company: "Údaje o společnosti",
    where_you_serve: "Kde působíte a co nabízíte",
    commitments: "Závazek „platí zaměstnavatel“",
    licences: "Licence",
  },
  reviewUsuallyTakes: (days: number) =>
    `Kontrola obvykle trvá ${days} ${plural("cs", days, { one: "pracovní den", few: "pracovní dny", many: "pracovního dne", other: "pracovních dní" })}.`,
  reviewChecks: ["Název vaší společnosti a registrační číslo", "Vaše webové stránky", "Licence, které uvádíte"],
  resubmitLabel: "Údaje, na které se náš tým ptal, jsou aktualizované nebo nevyžadují změnu.",
  resubmitRequired: "Potvrďte, že údaje, na které se náš tým ptal, jsou aktualizované nebo nevyžadují změnu.",
  chooseStep: "Vyberte krok, který se má znovu otevřít.",
  registrationClosed: "Registrace náborových společností a agentur práce teď není otevřená.",
  organizationSuspended: "Tato organizace je pozastavená, a proto ji nelze odeslat ke kontrole.",
  missingFields: {
    legal_entity_identifier: "Doplňte registrační číslo společnosti, DIČ nebo jiný identifikátor a odešlete znovu.",
    sources_from: "Vyberte alespoň jednu zemi, ze které získáváte pracovníky, a odešlete znovu.",
    serves_market: "Vyberte alespoň jednu zemi, kterou obsluhujete, a odešlete znovu.",
    occupations: "Vyberte alespoň jednu profesi, pro kterou nabíráte nebo poskytujete pracovníky, a odešlete znovu.",
    recruitment_type: "Vyberte typ náboru a odešlete znovu.",
    staffing_types: "Vyberte alespoň jeden typ agenturního zaměstnávání a odešlete znovu.",
    employer_pays_commitment: "Vlastník musí přijmout aktuální závazek „platí zaměstnavatel“, poté odešlete znovu.",
    agency_licence: "Doplňte platnou licenci pro náborovou nebo agenturní činnost a odešlete znovu.",
    workforce_listing: "Uveďte alespoň jednu skupinu pracovníků, které můžete poskytnout, a odešlete znovu.",
  },
} satisfies Translation<typeof en>;
