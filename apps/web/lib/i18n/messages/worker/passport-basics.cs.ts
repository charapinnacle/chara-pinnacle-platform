import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-basics";

export default {
  firstName: "Jméno",
  lastName: "Příjmení",
  headline: "Titulek",
  headlineHint:
    "Jeden řádek o vaší práci, například „Svářeč s 6 lety praxe“. Nezadávejte čísla dokladů, datum narození, náboženství, zdravotní ani jiné citlivé údaje.",
  currentCountry: "Současná země",
  city: "Město (nepovinné)",
  cityHint: "Zaměstnavatelé ho uvidí jen v žádosti, kterou jim pošlete.",
  typeCity: "Napište město",
  noSuggestion: "Žádný návrh",
  save: "Uložit údaje",
  failed: "Vaše údaje se nepodařilo uložit",
  saved: "Vaše údaje byly uloženy",
  createFailed: "Váš CHARA Passport se nepodařilo vytvořit",
  created: "Váš CHARA Passport byl vytvořen",
  creating: "Vytváření vašeho CHARA Passport...",
  create: "Vytvořit CHARA Passport",
} satisfies Translation<typeof en>;
