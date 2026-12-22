import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-suggestions";

export default {
  criteria: {
    industry: { met: "Dirba jūsų sektoriuje", notMet: "Nenurodo jūsų sektoriaus" },
    recruitment_type: {
      met: "Siūlo jums reikalingą įdarbinimo tipą",
      notMet: "Nesiūlo jums reikalingo įdarbinimo tipo",
    },
    capacity: {
      met: "Dabartiniai skelbimai padengia jums reikalingą darbuotojų skaičių kiekvienai profesijai",
      notMet: "Dabartiniai skelbimai nepadengia jums reikalingo darbuotojų skaičiaus kiekvienai profesijai",
    },
    available_before_start: {
      met: "Iki jūsų pradžios datos kiekvienai profesijai bus pakankamai darbuotojų",
      notMet: "Iki jūsų pradžios datos ne kiekvienai profesijai bus pakankamai darbuotojų",
    },
  },
  noSuggestions: {
    none: (countries: string) => `Kol kas nėra sąraše esančių partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
    recruitment: (countries: string) =>
      `Kol kas nėra sąraše esančių įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
    staffing: (countries: string) =>
      `Kol kas nėra sąraše esančių laikinojo įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
    both: (countries: string) =>
      `Kol kas nėra sąraše esančių įdarbinimo ar laikinojo įdarbinimo partnerių, aptarnaujančių šias profesijas. Paskirties šalys: ${countries}`,
  },
  serves: (countries: string) => `Aptarnaujamos šalys: ${countries}`,
  recruits: (occupations: string) => `Įdarbina šioms profesijoms: ${occupations}`,
  supplies: (occupations: string) => `Tiekia darbuotojų šioms profesijoms: ${occupations}`,
  availableFrom: (available: string, date: string) => `Prieinama: ${available} nuo ${date}`,
  occupationAvailableFrom: (available: string, occupation: string, date: string) => `${occupation}: ${available} nuo ${date}`,
  noListing: (occupations: string) => `nėra skelbimų: ${occupations}`,
  separator: ". ",
  coverageSeparator: "; ",
  kinds: {
    staffing: "Laikinojo įdarbinimo įmonė",
    recruitmentAlsoStaffing: "Įdarbinimo agentūra, taip pat teikia laikinojo įdarbinimo paslaugas",
    recruitment: "Įdarbinimo agentūra",
  },
  count: (count: number) => `Pasiūlyta partnerių: ${formatCount(count, "lt")}.`,
  countMore: (count: number) =>
    `Pasiūlyta partnerių: ${formatCount(count, "lt")}. Tinka ir daugiau partnerių; kitų ieškokite kataloguose.`,
  planDisclosure:
    "Už aukštesnę vietą sumokėti negalima. Prieinamumo skelbimus, kuriais remiasi pajėgumo ir pradžios datos kriterijai, partneris gali pridėti tik neviršydamas savo plano limito.",
  criteriaMet: "Atitinkami kriterijai",
  criteriaNotMet: "Neatitinkami kriterijai",
  criteriaMetBy: (name: string) => `Kriterijai, kuriuos atitinka ${name}`,
  criteriaNotMetBy: (name: string) => `Kriterijai, kurių neatitinka ${name}`,
  availabilityConfirmed: (date: string) => `Prieinamumas patvirtintas <time>${date}</time>`,
  emptyDescription: "Ieškokite partnerių kataloguose arba užsukite vėliau.",
  recruitmentPartners: "Įdarbinimo partneriai",
  staffingPartners: "Laikinojo įdarbinimo partneriai",
  suggestedPartners: "Pasiūlyti partneriai",
} satisfies Translation<typeof en>;
