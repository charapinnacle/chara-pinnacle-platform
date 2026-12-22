import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./forms";

export default {
  countOf: (count: string, limit: string, noun: string) => `${count} z ${limit} (${noun})`,
  characterCount: (used: number, max: number) => `Znaků: ${formatCount(used, "cs")} z ${formatCount(max, "cs")}`,
  noMatch: "Žádná shoda",
  showOptions: (label: string) => `Zobrazit možnosti: ${label}`,
  remove: (name: string) => `Odebrat: ${name}`,
  selectDate: "Vyberte datum",
  noDateChosen: "Datum nevybráno",
  chooseDate: "Vyberte datum",
  previousMonth: "Předchozí měsíc",
  nextMonth: "Další měsíc",
  month: "Měsíc",
  year: "Rok",
  today: "Dnes",
  clear: "Vymazat",
  atLeastCharacters: (count: number) => `Alespoň ${count} znaků`,
  showPassword: "Zobrazit heslo",
  hidePassword: "Skrýt heslo",
  invalidField: "Toto pole není platné",
  thereIsAProblem: "Vyskytl se problém",
  readFullText: "Přečíst celý text",
  opensInNewTab: "(otevře se na nové kartě)",
  accountKinds: {
    worker: { label: "Pracovník", description: "Hledejte práci a ucházejte se o nabídky." },
    company: { label: "Zaměstnavatel", description: "Zveřejňujte nabídky a najímejte." },
    recruitment_company: { label: "Náborová společnost", description: "Hledejte kandidáty pro zaměstnavatele. Zveřejněno po kontrole naším týmem." },
    staffing_company: { label: "Agentura práce", description: "Poskytujte pracovníky zaměstnavatelům. Zveřejněno po kontrole naším týmem." },
  },
  kindIsFinal: `Tuto volbu později nelze změnit. Chcete-li ${BRAND_NAME} používat jako pracovník i jako zaměstnavatel, zaregistrujte druhý účet s jinou e-mailovou adresou.`,
  organizationTypes: { employer: "Zaměstnavatel", recruitment_company: "Náborová společnost", staffing_company: "Agentura práce" },
  memberRoles: { owner: "Vlastník", admin: "Správce", member: "Člen" },
} satisfies Translation<typeof en>;
