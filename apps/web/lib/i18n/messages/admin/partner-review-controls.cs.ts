import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review-controls";

export default {
  checklist: "Kontrolní seznam",
  staffChecks: {
    legalEntity: "Právnická osoba odpovídá veřejnému rejstříku",
    website: "Web patří společnosti",
    licences: "Licence zkontrolovány",
  },
  checklistRequired: "Před schválením zaškrtněte všechny body kontrolního seznamu.",
  decisions: {
    approve: {
      open: "Schválit a zařadit",
      title: "Zařadit partnera",
      confirm: "Zařadit partnera",
      audience: "Uloží se do záznamu o kontrole. Společnost se dozví, že byla zařazena, ale bez tohoto důvodu.",
    },
    request_info: {
      open: "Vyžádat informace",
      title: "Vyžádat informace",
      confirm: "Odeslat žádost",
      audience: "Společnost si přečte tuto zprávu spolu s krokem, který se znovu otevře.",
    },
    decline: {
      open: "Zamítnout",
      title: "Zamítnout partnera",
      confirm: "Zamítnout partnera",
      audience: "Společnost si přečte toto odůvodnění. Zamítnutí je konečné.",
    },
  },
  notSaved: "Rozhodnutí nebylo uloženo",
  stepToReopen: "Krok k opětovnému otevření",
  chooseAStep: "Vyberte krok",
  messageToCompany: "Zpráva pro společnost",
  reasonRequired: (max: number) => `Povinné, 10 až ${max} znaků.`,
  couldNotOpenFile: "Soubor se nepodařilo otevřít",
  fileOpening: "Soubor se otevírá",
  openEvidence: "Otevřít doklad",
  openEvidenceFor: (country: string) => `Otevřít doklad (země: ${country})`,
} satisfies Translation<typeof en>;
