import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./application-refusals";

export default {
  fields: { first_name: "Jméno", last_name: "Příjmení", current_country: "Současná země", occupation_id: "Povolání" },
  fieldsInSentence: { first_name: "jméno", last_name: "příjmení", current_country: "současná země", occupation_id: "povolání" },
  addField: {
    first_name: "Přidat jméno",
    last_name: "Přidat příjmení",
    current_country: "Přidat současnou zemi",
    occupation_id: "Přidat povolání",
  },
  completePassport: "Než se budete ucházet, doplňte svůj CHARA Passport.",
  openPassport: "Otevřít CHARA Passport",
  addFields: (fields: string) => `Než se budete ucházet, doplňte do CHARA Passport: ${fields}.`,
  rateLimitedLater: "Za krátkou dobu bylo odesláno mnoho žádostí. Zkuste to znovu později.",
  rateLimitedIn: (inMinutes: string) => `Za krátkou dobu bylo odesláno mnoho žádostí. Zkuste to znovu ${inMinutes}.`,
  documentNotFound: "Jeden z vybraných dokumentů už není k dispozici. Načtěte stránku znovu a vyberte dokumenty znovu.",
  notCandidate: "Ucházet se může jen aktivní účet uchazeče.",
  accountInactive: "Váš účet se ruší, proto se nemůžete ucházet. Chcete-li se znovu ucházet, zrušte uzavření účtu v nastavení.",
  goToSettings: "Přejít do nastavení",
  directHiringBlocked:
    "Přímé zaměstnávání z vaší země v zemi této nabídky není povoleno, proto se nemůžete ucházet přímo. Pomoci vám může licencovaný náborový partner.",
  coverNoteTooLong: "Váš motivační dopis je příliš dlouhý. Zkraťte ho a odešlete znovu.",
  tooManyDocuments: "Je vybráno příliš mnoho dokumentů. Vyberte méně a odešlete znovu.",
  fault: (reference: string) => `Podávání žádostí je dočasně nedostupné. Zkuste to prosím později. Reference: ${reference}.`,
  notFound: "Tuto žádost se nepodařilo najít.",
  notWithdrawable: "Tuto žádost už nelze stáhnout. Načtěte stránku znovu a uvidíte její fázi.",
  notSavable: "Tuto nabídku už nelze uložit.",
  onlyCandidatesSave: "Nabídky si mohou ukládat jen uchazeči.",
} satisfies Translation<typeof en>;
