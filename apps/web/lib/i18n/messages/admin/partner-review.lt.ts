import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review";

export default {
  infoSteps: {
    company: "Įmonės duomenys",
    where_you_serve: "Kur teikiate paslaugas ir ką siūlote",
    commitments: "Įsipareigojimas „moka darbdavys“",
    licences: "Licencijos",
  },
  reviewUsuallyTakes: (days: number) =>
    `Patikra paprastai trunka ${days} ${plural("lt", days, { one: "darbo dieną", few: "darbo dienas", many: "darbo dienos", other: "darbo dienų" })}.`,
  reviewChecks: ["Jūsų įmonės pavadinimas ir registracijos numeris", "Jūsų svetainė", "Jūsų nurodytos licencijos"],
  resubmitLabel: "Atnaujinau tai, ko prašė mūsų komanda, arba patikrinau, kad nieko keisti nereikia.",
  resubmitRequired: "Patvirtinkite, kad atnaujinote tai, ko prašė mūsų komanda, arba kad nieko keisti nereikia.",
  chooseStep: "Pasirinkite žingsnį, kurį atverti iš naujo.",
  registrationClosed: "Įdarbinimo agentūrų ir laikinojo įdarbinimo įmonių registracija šiuo metu neatidaryta.",
  organizationSuspended: "Ši organizacija sustabdyta, todėl jos negalima pateikti patikrai.",
  missingFields: {
    legal_entity_identifier: "Nurodykite įmonės registracijos numerį, PVM mokėtojo kodą ar kitą identifikatorių ir pateikite dar kartą.",
    sources_from: "Pasirinkite bent vieną šalį, iš kurios atrenkate darbuotojus, ir pateikite dar kartą.",
    serves_market: "Pasirinkite bent vieną šalį, kurioje teikiate paslaugas, ir pateikite dar kartą.",
    occupations: "Pasirinkite bent vieną profesiją, kuriai atrenkate ar tiekiate darbuotojus, ir pateikite dar kartą.",
    recruitment_type: "Pasirinkite įdarbinimo tipą ir pateikite dar kartą.",
    staffing_types: "Pasirinkite bent vieną laikinojo įdarbinimo tipą ir pateikite dar kartą.",
    employer_pays_commitment: "Savininkas turi priimti galiojantį įsipareigojimą „moka darbdavys“, tada pateikite dar kartą.",
    agency_licence: "Pridėkite galiojančią įdarbinimo ar laikinojo įdarbinimo veiklos licenciją ir pateikite dar kartą.",
    workforce_listing: "Nurodykite bent vieną darbuotojų grupę, kurią galite tiekti, ir pateikite dar kartą.",
  },
} satisfies Translation<typeof en>;
