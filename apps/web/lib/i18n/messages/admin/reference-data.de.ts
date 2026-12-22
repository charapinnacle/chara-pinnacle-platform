import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./reference-data";

export default {
  name: "Name",
  searchWords: "Suchbegriffe",
  edit: "Bearbeiten",
  editTitle: (name: string) => `${name} bearbeiten`,
  saved: (name: string) => `${name} ist gespeichert`,
  none: "Keine",
  actions: "Aktionen",
  errors: {
    nameTooShort: "Der Name muss mindestens 2 Zeichen haben.",
    nameTooLong: "Der Name darf höchstens 120 Zeichen haben.",
    nameControl: "Der Name darf keine Steuerzeichen enthalten.",
    tooManyWords: (max: number) => `Geben Sie höchstens ${max} Suchbegriffe ein.`,
    wordTooLong: (max: number) => `Jeder Suchbegriff darf höchstens ${max} Zeichen haben.`,
    nameLength: "Geben Sie einen Namen mit 2 bis 120 Zeichen ein.",
  },
  industries: {
    title: "Branchen",
    intro: "Die Branchen, aus denen Unternehmen, Stellen und Kandidaten wählen. Eine Änderung erscheint sofort in jeder Branchenliste und wird im Audit-Protokoll gespeichert.",
    failure: "Die Branche wurde nicht gespeichert",
    add: "Branche hinzufügen",
    addTitle: "Eine Branche hinzufügen",
    nameHint: "So, wie jede Branchenliste sie zeigt.",
    wordsHint: "Durch Kommas getrennt, zum Beispiel Logistik, Fracht, Lager. Wer einen davon eingibt, findet diese Branche.",
    save: "Branche speichern",
    listDescription: "Jede Branche wird über ihren Namen und ihre Suchbegriffe gefunden.",
    industry: "Branche",
    otherTitle: "Unter „Sonstige“ angegeben",
    otherDescription:
      "Was Unternehmen eingegeben haben, als sie „Sonstige“ gewählt haben. Für einen Namen, der oft vorkommt, fügen Sie einer Branche einen Suchbegriff hinzu oder legen Sie eine Branche an.",
    noOther: "Noch kein Unternehmen hat „Sonstige“ gewählt",
    companies: "Unternehmen",
    nameTaken: "Eine andere Branche hat bereits diesen Namen.",
    limitReached: "Es können keine weiteren Branchen hinzugefügt werden: Die vier freien Codes sind vergeben.",
  },
  occupations: {
    title: "Berufe",
    intro:
      "Die Berufe, aus denen Kandidaten, Stellen und Partner wählen, einer je ISCO-08-Gruppe. Damit eine eingegebene Berufsbezeichnung ihren Beruf findet, fügen Sie sie als Suchbegriff hinzu. Eine Änderung erscheint sofort in jeder Berufsliste und wird im Audit-Protokoll gespeichert.",
    failure: "Der Beruf wurde nicht gespeichert",
    nameHint: "So, wie jede Berufsliste ihn zeigt.",
    wordsHint: "Durch Kommas getrennt, zum Beispiel DevOps, Backend, Full Stack. Wer einen davon eingibt, findet diesen Beruf.",
    save: "Beruf speichern",
    find: "Beruf suchen",
    findHint: "Ein Teil des Namens, ein Suchbegriff oder der Code.",
    noMatch: "Kein Beruf passt",
    occupation: "Beruf",
    code: "Code",
    nameTaken: "Ein anderer Beruf hat bereits diesen Namen.",
  },
} satisfies Translation<typeof en>;
