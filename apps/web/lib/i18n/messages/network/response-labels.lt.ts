import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-labels";

export default {
  partnerStatus: {
    submitted: "Išsiųstas",
    updated: "Pakeistas",
    withdrawn: "Atšauktas",
    shortlisted: "Atrinktas į trumpąjį sąrašą",
    selected: "Pasirinktas",
    declined: "Atmestas",
  },
  employerStatus: {
    submitted: "Gautas",
    updated: "Gautas",
    withdrawn: "Atšauktas",
    shortlisted: "Atrinktas į trumpąjį sąrašą",
    selected: "Pasirinktas",
    declined: "Atmestas",
  },
  updatedBadge: "Atnaujintas",
  feeModels: {
    fee_per_hire: "Mokestis už įdarbintą darbuotoją",
    percent_first_year_salary: "Pirmųjų metų atlyginimo procentas",
    hourly_rate: "Valandinis tarifas",
    monthly_rate: "Mėnesinis tarifas",
    on_request: "Pagal susitarimą",
  },
  feeModelDescriptions: {
    fee_per_hire: "Fiksuota suma už kiekvieną įdarbintą darbuotoją.",
    percent_first_year_salary: "Kiekvieno darbuotojo pirmųjų metų atlyginimo dalis.",
    hourly_rate: "Suma už kiekvieną dirbtą valandą, laikinajam įdarbinimui.",
    monthly_rate: "Suma už kiekvieną dirbtą mėnesį, laikinajam įdarbinimui.",
    on_request: "Mokestį su darbdaviu suderinate vėliau.",
  },
  percentOfSalary: (percent: string) => `${percent} pirmųjų metų atlyginimo`,
  perHour: (money: string) => `${money} už valandą`,
  perMonth: (money: string) => `${money} už mėnesį`,
  perHire: (money: string) => `${money} už įdarbintą darbuotoją`,
  feeInclusions: {
    trade_test: "Profesinis testas",
    medical_check: "Sveikatos patikra",
    visa_and_permit_fees: "Vizų ir leidimų mokesčiai",
    flights: "Skrydžiai",
    first_month_accommodation: "Pirmojo mėnesio apgyvendinimas",
    pre_departure_training: "Mokymai prieš išvykimą",
    insurance: "Draudimas",
  },
  listSeparator: ", ",
  notAParty: `${BRAND_NAME} nėra jokio susitarimo ar mokėjimo tarp jūsų ir darbdavio šalis.`,
  notAPartyEmployer: `${BRAND_NAME} nėra jokio susitarimo ar mokėjimo tarp jūsų ir partnerio šalis.`,
  shown: (count: number) => `Rodoma atsakymų: ${formatCount(count, "lt")}`,
  shownMore: (count: number) => `Rodoma atsakymų: ${formatCount(count, "lt")}, daugiau kitame puslapyje`,
  fields: {
    capacity: "Siūlomi darbuotojai",
    available_from: "Prieinami nuo",
    timeline_note: "Terminai",
    experience_note: "Susijusi patirtis",
    fee_model: "Mokesčio modelis",
    fee_amount: "Mokesčio suma",
    fee_currency: "Mokesčio valiuta",
    notes: "Pastabos",
  },
  fee: "Mokestis",
  notGiven: "Nenurodyta",
  notStated: "Nenurodyta",
  terms: {
    feeIncludes: "Į mokestį įeina",
    guarantee: "Garantija",
    noGuarantee: "Be garantijos",
    freeReplacement: (days: number) =>
      `Nemokamas pakeitimas per ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
    assignment: "Darbo laikotarpis",
    weeks: (weeks: number) =>
      `${formatCount(weeks, "lt")} ${plural("lt", weeks, { one: "savaitė", few: "savaitės", many: "savaitės", other: "savaičių" })}`,
    leadTime: "Paruošimo laikas",
    weeksToArrival: (weeks: number) =>
      `${formatCount(weeks, "lt")} ${plural("lt", weeks, { one: "savaitė", few: "savaitės", many: "savaitės", other: "savaičių" })} nuo atrankos iki atvykimo`,
    language: "Kalba",
    languageAtLeast: (language: string, level: string) => `${language}, ne žemesnis nei ${level} lygis`,
    experienceAtLeast: "Patirtis, ne mažiau kaip",
    certificates: "Sertifikatai ir testai",
  },
  documentsLimitOne: "Galite pridėti vieną dokumentą",
  documentsLimit: (spelled: string, count: number) =>
    `Galite pridėti iki ${spelled} ${plural("lt", count, { one: "dokumento", few: "dokumentų", many: "dokumento", other: "dokumentų" })}`,
} satisfies Translation<typeof en>;
