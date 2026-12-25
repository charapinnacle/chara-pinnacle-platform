import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-availability";

export default {
  saveFailed: "Nepavyko išsaugoti skelbimo",
  addListing: "Pridėti skelbimą",
  listingsOfLimit: (count: number, limit: number) =>
    `${formatCount(count, "lt")} iš ${formatCount(limit, "lt")} ${plural("lt", limit, { one: "skelbimo", few: "skelbimų", many: "skelbimo", other: "skelbimų" })}.`,
  emptyTitle: "Prieinamumas dar nenurodytas",
  emptyMember: "Darbuotojus, kuriuos jūsų įmonė gali pasiūlyti, nurodo savininkas arba administratorius.",
  emptyNoProfile:
    "Skelbime nurodoma viena iš jūsų siūlomų profesijų ir viena iš šalių, iš kurių atrenkate darbuotojus. Pirmiausia pridėkite jas aukščiau.",
  listLabel: "Prieinamumo skelbimai",
  heading: (occupation: string, country: string) => `${occupation}, ${country}`,
  listingName: (occupation: string, country: string) => `${occupation}, ${country}`,
  edit: "Redaguoti",
  delete: "Ištrinti",
  theListingFor: (name: string) => ` skelbimą: ${name}`,
  editTitle: "Redaguoti skelbimą",
  deleteTitle: (name: string) => `Ištrinti skelbimą (${name})?`,
  listingSaved: "Skelbimas išsaugotas",
  occupation: "Profesija",
  chooseOccupation: "Pasirinkite profesiją",
  noMatchingOccupation: "Atitinkančių profesijų nėra",
  sourceCountry: "Kilmės šalis",
  chooseCountry: "Pasirinkite šalį",
  noMatchingCountry: "Atitinkančių šalių nėra",
  forExample: (value: string) => `Pavyzdžiui, ${value}`,
  availableFrom: "Prieinami nuo",
  availableFromHint: "Ankstesnė data išsaugoma kaip šiandiena.",
  skillsLegend: "Darbuotojų įgūdžiai",
  optional: "(neprivaloma)",
  language: "Kalba",
  chooseLanguage: "Pasirinkite kalbą",
  noMatchingLanguage: "Atitinkančių kalbų nėra",
  levelAtLeast: "Mažiausias lygis",
  chooseLevel: "Pasirinkite lygį",
  experienceAtLeast: "Mažiausia patirtis (metais)",
  certificates: "Sertifikatai ir testai",
  certificatesHint: (max: number) =>
    `Pavyzdžiui, „ISO 9606-1 suvirintojai, 3G ir 6G, išlaikę profesinį testą“. Iki ${formatCount(max, "lt")} simb.`,
  cancel: "Atšaukti",
  saving: "Išsaugoma...",
  saveListing: "Išsaugoti skelbimą",
  deleteFailed: "Nepavyko ištrinti skelbimo",
  deleteBody: "Skelbimas pašalinamas. To atšaukti negalima.",
  listingDeleted: "Skelbimas ištrintas",
  deleteListing: "Ištrinti skelbimą",
  partnerTypes: {
    recruitment_company: {
      available: "Kandidatai, paruošti pristatyti",
      monthly: "Per mėnesį įdarbinami kandidatai",
      intro: "Kiek atrinktų kandidatų galite pasiūlyti dabar ir įdarbinti kas mėnesį vienai profesijai ir kilmės šaliai.",
      line: (available: number, monthly: number, date: string) =>
        `Paruošti kandidatai: ${formatCount(available, "lt")}, per mėnesį: ${formatCount(monthly, "lt")}, nuo ${date}`,
      empty: "Nurodykite, kiek kandidatų galite pasiūlyti dabar ir įdarbinti kas mėnesį, pagal profesiją ir kilmės šalį.",
    },
    staffing_company: {
      available: "Dabar prieinami darbuotojai",
      monthly: "Papildomi darbuotojai per mėnesį",
      intro: "Kiek savo įmonėje įdarbintų darbuotojų galite pasiūlyti dabar ir kas mėnesį vienai profesijai ir kilmės šaliai.",
      line: (available: number, monthly: number, date: string) =>
        `Prieinama: ${formatCount(available, "lt")}, per mėnesį: ${formatCount(monthly, "lt")}, nuo ${date}`,
      empty: "Nurodykite, kiek darbuotojų galite pasiūlyti dabar ir kas mėnesį, pagal profesiją ir kilmės šalį.",
    },
  },
  errors: {
    chooseOccupation: "Pasirinkite profesiją.",
    occupationNotOffered: "Pasirinkite vieną iš jūsų siūlomų profesijų.",
    chooseSourceCountry: "Pasirinkite kilmės šalį.",
    countryNotSourced: "Pasirinkite vieną iš šalių, iš kurių atrenkate darbuotojus.",
    enterAvailable: "Įveskite, kiek darbuotojų prieinama dabar.",
    enterMonthly: "Įveskite, kiek darbuotojų galite pasiūlyti kas mėnesį.",
    enterAvailableFrom: "Įveskite datą, nuo kurios darbuotojai prieinami.",
    wholeNumber: (min: number, max: number) => `Įveskite sveikąjį skaičių nuo ${formatCount(min, "lt")} iki ${formatCount(max, "lt")}.`,
    validDate: "Pasirinkite tinkamą datą.",
    dateWithinDays: (days: number) =>
      `Pasirinkite datą ne vėliau kaip po ${formatCount(days, "lt")} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })}.`,
  },
} satisfies Translation<typeof en>;
