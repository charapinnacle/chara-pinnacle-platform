import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./forms";

export default {
  countOf: (count: string, limit: string, noun: string) => `${count} iš ${limit} (${noun})`,
  characterCount: (used: number, max: number) => `Simbolių: ${formatCount(used, "lt")} iš ${formatCount(max, "lt")}`,
  noMatch: "Nėra atitikmenų",
  showOptions: (label: string) => `Rodyti parinktis: ${label}`,
  remove: (name: string) => `Pašalinti: ${name}`,
  selectDate: "Pasirinkite datą",
  noDateChosen: "Data nepasirinkta",
  chooseDate: "Pasirinkite datą",
  previousMonth: "Ankstesnis mėnuo",
  nextMonth: "Kitas mėnuo",
  month: "Mėnuo",
  year: "Metai",
  today: "Šiandien",
  clear: "Išvalyti",
  atLeastCharacters: (count: number) => `Mažiausiai ${count} simb.`,
  showPassword: "Rodyti slaptažodį",
  hidePassword: "Slėpti slaptažodį",
  invalidField: "Šis laukas užpildytas neteisingai",
  thereIsAProblem: "Yra klaida",
  readFullText: "Skaityti visą tekstą",
  opensInNewTab: "(atsidaro naujame skirtuke)",
  accountKinds: {
    worker: { label: "Darbuotojas", description: "Ieškokite darbo ir teikite paraiškas." },
    company: { label: "Darbdavys", description: "Skelbkite darbo vietas ir samdykite." },
    recruitment_company: { label: "Įdarbinimo agentūra", description: "Raskite kandidatų darbdaviams. Įtraukiama į sąrašą po mūsų komandos patikros." },
    staffing_company: { label: "Laikinojo įdarbinimo įmonė", description: "Tiekite darbuotojus darbdaviams. Įtraukiama į sąrašą po mūsų komandos patikros." },
  },
  kindIsFinal: `Šio pasirinkimo vėliau pakeisti negalima. Jei norite naudotis ${BRAND_NAME} ir kaip darbuotojas, ir kaip darbdavys, užsiregistruokite antrą paskyrą kitu el. pašto adresu.`,
  organizationTypes: { employer: "Darbdavys", recruitment_company: "Įdarbinimo agentūra", staffing_company: "Laikinojo įdarbinimo įmonė" },
  memberRoles: { owner: "Savininkas", admin: "Administratorius", member: "Narys" },
} satisfies Translation<typeof en>;
