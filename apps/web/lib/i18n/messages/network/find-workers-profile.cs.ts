import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-profile";

export default {
  title: "Profil pracovníka",
  refusals: {
    plan: "Úplné profily pracovníků jsou součástí placených tarifů, které zahrnují vyhledávání pracovníků.",
    rate_limited: "Za krátkou dobu bylo otevřeno příliš mnoho profilů. Počkejte minutu a zkuste to znovu.",
    direct_hiring_blocked: "Přímý nábor ze země tohoto pracovníka do vaší země není povolen, proto se úplný profil nezobrazuje.",
    direct_hiring_partner_required:
      "Nábor ze země tohoto pracovníka do vaší země vyžaduje licencovaného náborového partnera, proto se úplný profil nezobrazuje.",
  },
  cannotOpen: "Tento profil nelze otevřít.",
  seePlans: "Zobrazit tarify",
  availableNow: "K dispozici ihned",
  availableFrom: (date: string) => `K dispozici od ${date}`,
  notAvailable: "Není k dispozici",
  notice:
    "Tento pracovník se rozhodl zobrazit firmám úplný profil. Vaše otevření i každé stažení se zobrazí v protokolu přístupů pracovníka. Tyto údaje používejte pouze pro nábor.",
  overview: "Přehled",
  employmentHistory: "Pracovní historie",
  education: "Vzdělání",
  training: "Školení a kvalifikace",
  workAuthorisation: "Oprávnění k práci",
  documents: "Dokumenty",
  occupation: "Povolání",
  experience: "Praxe",
  availability: "Dostupnost",
  wantsToWorkIn: "Chce pracovat v zemích",
  skills: "Dovednosti",
  languages: "Jazyky",
  years: (years: number) => plural("cs", years, { one: `${years} rok`, few: `${years} roky`, many: `${years} roku`, other: `${years} let` }),
  until: (date: string) => `do ${date}`,
  noDocuments: "Tento pracovník zatím nenahrál životopis ani certifikát.",
  cv: "Životopis",
  certificate: "Certifikát",
  document: {
    unavailable: "Tento dokument už není dostupný.",
    notScanned: "Tento soubor se ještě kontroluje a zatím ho nelze otevřít.",
  },
} satisfies Translation<typeof en>;
