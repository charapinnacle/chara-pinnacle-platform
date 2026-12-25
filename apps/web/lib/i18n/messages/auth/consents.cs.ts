import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./consents";

export default {
  useAs: (brand: string) => `Chci používat ${brand} jako`,
  createMyAccount: "Vytvořit můj účet",
  tryAgain: "Zkusit znovu",
  saveFailed: "Tento krok se nepodařilo uložit. Zkuste to znovu.",
  agreement: {
    accept: "Souhlasím s dokumenty: ",
    read: "přečetl(a) jsem: ",
    listComma: ", ",
    and: " a ",
    clauseComma: "; ",
    clauseAnd: "; ",
    age: "potvrzuji, že mi je alespoň 18 let",
  },
  ageConfirmation: "Potvrzuji, že mi je alespoň 18 let.",
  agreementRequired: "Pro vytvoření účtu souhlaste se smlouvami.",
  documentChanged: "Právní dokument se změnil. Obnovte stránku, abyste viděli aktuální verzi.",
  acceptDocument: (title: string) => `Souhlasím s dokumentem „${title}“`,
  readDocument: (title: string) => `Přečetl(a) jsem dokument „${title}“`,
  acceptRequired: (title: string) => `Pro pokračování souhlaste s dokumentem „${title}“.`,
  readRequired: (title: string) => `Pro pokračování potvrďte, že jste si přečetli dokument „${title}“.`,
  ageRequired: "Pro vytvoření účtu potvrďte, že vám je alespoň 18 let.",
  version: (version: string, date: string) => `Verze ${version} · ${date}`,
  fullTextOf: (title: string) => `– dokument „${title}“ (otevře se na nové kartě)`,
  partnerDraftNotice:
    "Návrh – dosud neschváleno právníky. Některé níže uvedené dokumenty pro partnery jsou návrhy; souhlasíte se zobrazenou verzí.",
  englishOnly: "Dokumenty jsou v angličtině. Závazný je anglický text.",
  saving: "Ukládání...",
  couldNotSave: "Odpověď se nepodařilo uložit",
  couldNotSetUp: "Účet se nepodařilo připravit",
  notSetUpYet: "Váš účet se zatím nepodařilo připravit.",
  updatedTitle: "Aktualizované dokumenty",
  changedHeading: "Naše dokumenty se změnily",
  changedLead: "Pro pokračování souhlaste s aktuální verzí každého níže uvedeného dokumentu.",
  acceptAndContinue: "Souhlasit a pokračovat",
} satisfies Translation<typeof en>;
