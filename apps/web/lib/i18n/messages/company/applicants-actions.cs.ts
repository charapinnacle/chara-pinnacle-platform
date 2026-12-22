import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applicants-actions";

export default {
  notFound: "Tohoto uchazeče se nepodařilo najít.",
  notes: {
    readOnly: "Vaše organizace nemá aktivní placený tarif, proto nelze přidávat poznámky.",
    suspended: "Vaše organizace je pozastavena, proto nelze přidávat poznámky.",
    invalid: "Poznámku se nepodařilo uložit. Zkontrolujte ji a zkuste to znovu.",
    rateLimited: "Dnes bylo provedeno příliš mnoho změn. Zkuste to znovu zítra.",
  },
  documents: {
    unavailable: "Tento dokument již není k dispozici.",
    notScanned: "Tento soubor se ještě kontroluje a zatím jej nelze otevřít.",
  },
  stages: {
    alreadyMoved: "Tento uchazeč již byl přesunut. Načtěte stránku znovu, abyste viděli aktuální fázi",
    suspended: "Vaše organizace je pozastavena, proto nelze měnit fáze.",
    readOnly: "Vaše organizace nemá aktivní placený tarif, proto nelze měnit fáze.",
    noShortlisting: "Váš tarif nezahrnuje užší výběr.",
    noteTooLong: "Poznámka je příliš dlouhá.",
    notAllowedFrom: (stage: string) => `Z fáze „${stage}“ není povoleno`,
    notAllowedFromCurrent: "Z aktuální fáze není povoleno",
  },
  export: {
    notFound: "Nenalezeno",
    notInPlan: "Váš tarif nezahrnuje export do CSV.",
    tooManyRows: "Uchazečů je příliš mnoho na jednorázový export. Filtrujte podle fáze.",
  },
  csvHeader: ["Kandidát", "Fáze", "Datum žádosti", "Úplnost (%)", "Dokumenty"],
} satisfies Translation<typeof en>;
