import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-page";

export default {
  title: "CHARA Passport",
  description: "Váš profil tak, jak ho uvidí zaměstnavatelé, až ho budete sdílet. Každá část se ukládá samostatně.",
  yourName: "Vaše jméno",
  addHeadline: "Níže přidejte titulek a svou zemi.",
  profileSections: "Sekce profilu",
  groups: {
    aboutYou: "O vás",
    experience: "Praxe",
    lookingFor: "Co hledáte",
    visibility: "Viditelnost a dokumenty",
  },
  links: {
    basics: "Vaše údaje",
    occupation: "Povolání",
    skills: "Dovednosti",
    languages: "Jazyky",
    experience: "Praxe a dostupnost",
    education: "Vzdělání",
    training: "Školení",
    employmentHistory: "Pracovní historie",
    countries: "Země",
    industries: "Odvětví",
    employmentTypes: "Typy úvazku",
    authorizations: "Povolení k práci",
    findWorkers: "Vyhledávání pracovníků",
    documents: "Dokumenty",
    accessLog: "Protokol přístupů",
  },
  sections: {
    completeness: "Úplnost",
    preferredCountries: "Preferované země",
    preferredIndustries: "Preferovaná odvětví",
    preferredEmploymentTypes: "Preferované typy úvazku",
    documents: "Správa dokumentů",
  },
  descriptions: {
    education: "Školy, vyšší odborné školy a univerzity.",
    training: "Kurzy a kvalifikace, které jste dokončili.",
    employmentHistory: "Práce, které jste vykonávali, po měsících.",
    authorizations: "Země, ve kterých smíte pracovat. Přidejte jen zemi a případně datum, kdy povolení vyprší.",
    findWorkers:
      "Zaměstnavatelé a náborové společnosti hledají pracovníky ve vyhledávání pracovníků. Vaši kartu uvidí jen tehdy, když ji zapnete, a nikdy neuvidí vaše jméno.",
    documents: "Své dokumenty vidíte jen vy: jsou uloženy soukromě a zde je můžete stáhnout, přejmenovat nebo smazat.",
    accessLog:
      "Pokaždé, když organizace otevře některý z vašich dokumentů, zaznamená se to sem s datem a časem. Pokud záznam nepoznáváte, nahlaste ho.",
  },
} satisfies Translation<typeof en>;
