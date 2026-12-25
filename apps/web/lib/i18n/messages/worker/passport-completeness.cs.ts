import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-completeness";

export default {
  complete: "dokončeno",
  meter: "Úplnost CHARA Passport",
  next: "Další:",
  profileComplete: "Profil je úplný",
  nudgeLabel: "Doplňte svůj CHARA Passport",
  nudge: "Úplný CHARA Passport dává zaměstnavatelům víc podkladů k jednání.",
  done: "hotovo",
  notDone: "nehotovo",
  howCalculated: "Jak se to počítá?",
  explanation: "Skóre je součet bodů za položky, které jste dokončili, ze 100. Nic jiného se nepočítá.",
  points: (label: string, weight: number) =>
    `${label}: ${weight} ${plural("cs", weight, { one: "bod", few: "body", many: "bodu", other: "bodů" })}`,
  items: {
    names: { label: "Jméno a země", rule: "Vaše jméno, příjmení a země" },
    occupation: { label: "Povolání", rule: "Povolání vybrané ze seznamu ISCO-08" },
    skills: { label: "Dovednosti", rule: "Alespoň 3 dovednosti" },
    cv: { label: "Životopis", rule: "Životopis, který prošel kontrolou souboru" },
    languages: { label: "Jazyky", rule: "Alespoň 1 jazyk" },
    experience: { label: "Roky praxe", rule: "Jakýkoli počet let, včetně 0" },
    availability: { label: "Dostupnost", rule: "Jakákoli volba, včetně „Nejsem k dispozici“" },
    authorization: { label: "Povolení k práci", rule: "Alespoň jedna země s dosud platným povolením k práci" },
    headline: { label: "Titulek", rule: "Neprázdný titulek" },
    training: { label: "Školení", rule: "Alespoň 1 záznam o školení" },
    employmentHistory: { label: "Pracovní historie", rule: "Alespoň 1 záznam pracovní historie" },
  },
} satisfies Translation<typeof en>;
