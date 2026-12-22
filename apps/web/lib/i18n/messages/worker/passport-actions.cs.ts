import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-actions";

export default {
  alreadyAdded: "Tohle už ve vašem CHARA Passport je.",
  checkValues: "Zkontrolujte hodnoty a zkuste to znovu.",
  dateRefused: "Vyberte dnešní nebo pozdější datum, které není příliš daleko.",
  entryGone: "Tato položka už ve vašem CHARA Passport není. Načtěte stránku znovu.",
  limits: {
    worker_skills: "Dosáhli jste limitu dovedností ve vašem CHARA Passport.",
    worker_languages: "Dosáhli jste limitu jazyků ve vašem CHARA Passport.",
    worker_preferred_countries: "Dosáhli jste limitu preferovaných zemí ve vašem CHARA Passport.",
    worker_training: "Dosáhli jste limitu záznamů o školení ve vašem CHARA Passport.",
    worker_education: "Dosáhli jste limitu záznamů o vzdělání ve vašem CHARA Passport.",
    worker_employment_history: "Dosáhli jste limitu záznamů pracovní historie ve vašem CHARA Passport.",
    worker_preferred_industries: "Dosáhli jste limitu preferovaných odvětví ve vašem CHARA Passport.",
  },
  releaseOff: "Vyhledávání pracovníků teď není k dispozici.",
  wordingChanged: "Text souhlasu se změnil. Než to zapnete, načtěte stránku znovu a přečtěte si aktuální verzi.",
  notActive: "Vaši kartu nelze zobrazit, dokud je účet pozastaven nebo se odstraňuje.",
  showCardFirst: "Nejprve zobrazte svou kartu ve vyhledávání pracovníků.",
} satisfies Translation<typeof en>;
