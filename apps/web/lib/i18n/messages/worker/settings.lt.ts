import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./settings";

export default {
  description: "Jūsų paskyra, prisijungimo būdas, gaunami el. laiškai ir jūsų duomenys.",
  name: "Vardas",
  notSetYet: "Dar nenurodytas",
  nameDescription: "Rodomas jūsų paskyros meniu ir jūsų komandai.",
  emailAddress: "El. pašto adresas",
  languageDescription: "Puslapių kalba šioje naršyklėje.",
  none: "Nėra",
  security: "Prisijungimas ir saugumas",
  password: "Slaptažodis",
  passwordDescription: "Atsiųsime el. laišką su nuoroda naujam slaptažodžiui nustatyti.",
  changePassword: "Keisti slaptažodį",
  twoStep: "Dviejų veiksmų patvirtinimas",
  twoStepOn: (count: number, date: string) =>
    `Įjungta · ${count} ${plural("lt", count, { one: "įrenginys", few: "įrenginiai", many: "įrenginio", other: "įrenginių" })}, pirmasis pridėtas ${date}`,
  twoStepOff: "Išjungta. Jis privalomas savininkams, administratoriams ir platformos darbuotojams; įjungti gali bet kas.",
  manage: "Tvarkyti",
  turnOn: "Įjungti",
  notifications: "Pranešimai",
  emails: "El. laiškai",
  emailsDescription: "Pasirinkite, kurie pranešimai jus pasieks ir el. paštu. Visi pranešimai rodomi programoje.",
  manageEmails: "Tvarkyti el. laiškus",
  yourData: "Jūsų duomenys",
  downloadMyData: "Atsisiųsti mano duomenis",
  downloadDescription: "Mūsų saugomų jūsų asmens duomenų kopija.",
  requestCopy: "Prašyti kopijos",
  deleteAccount: "Ištrinti paskyrą",
  deleteDescription: "Paprašykite mūsų ištrinti jūsų profilį ir dokumentus. Turėsite laiko apsigalvoti.",
} satisfies Translation<typeof en>;
