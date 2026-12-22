import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-card";

export default {
  experience: "Praxe",
  availability: "Dostupnost",
  livesIn: "Země pobytu",
  languages: "Jazyky",
  skills: "Dovednosti",
  preferredCountries: "Preferované země",
  mayWorkIn: "Oprávnění k práci",
  preferredIndustries: "Preferovaná odvětví",
  preferredEmploymentTypes: "Preferované typy úvazku",
  training: "Školení",
  employmentHistory: "Pracovní historie",
  noneAdded: "Nic nepřidáno",
  occupationNotSet: "Povolání neuvedeno",
  availableNow: "K dispozici ihned",
  availableFrom: (date: string) => `K dispozici od ${date}`,
  notAvailable: "Momentálně není k dispozici",
  noExperience: "Zatím bez praxe",
  yearsOfExperience: (years: number) =>
    plural("cs", years, { one: `${years} rok praxe`, few: `${years} roky praxe`, many: `${years} roku praxe`, other: `${years} let praxe` }),
  since: (month: string) => `od ${month}`,
  period: (from: string, to: string) => `${from} – ${to}`,
  roleIn: (role: string, country: string, period: string) => `${role}, ${country}, ${period}`,
  shows: [
    "Váš titulek, povolání, dovednosti a roky praxe",
    "Vaše jazyky a dostupnost",
    "Země, ve které žijete, preferované země a země, kde smíte pracovat",
    "Školení, pracovní historie a preferovaná odvětví, jen pokud je zapnete",
  ],
  neverShows: [
    "Vaše jméno ani fotografie",
    "Váš e-mail, telefonní číslo ani jiné kontaktní údaje",
    "Vaše dokumenty, například životopis",
    "Názvy vašich dřívějších zaměstnavatelů",
  ],
} satisfies Translation<typeof en>;
