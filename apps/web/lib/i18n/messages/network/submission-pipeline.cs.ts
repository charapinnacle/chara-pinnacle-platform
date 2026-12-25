import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-pipeline";

export default {
  select: (name: string) => `Vybrat: ${name}`,
  board: "Nástěnka",
  column: (stage: string, count: number) => `${stage}, ${count}`,
  noCandidates: "Žádní kandidáti",
  submittedCandidates: "Předložení kandidáti",
  bulk: {
    notChanged: "Fáze nebyla změněna",
    decline: (stage: string) => `Odmítnout („${stage}“)`,
    moveTo: (stage: string) => `Přesunout do fáze „${stage}“`,
    label: "Hromadné akce",
    selected: (count: number) => `Vybráno: ${count}`,
    action: "Akce",
    selectFirst: "Nejprve vyberte kandidáty",
    selectionRange: (max: number) => `Vyberte 1 až ${max} kandidátů`,
    chooseAction: "Vyberte akci",
    reasonLabel: "Důvod (viditelný pro kandidáta)",
    chooseReason: "Vyberte důvod",
    otherReasonLabel: "Jiný důvod (viditelný pro kandidáta)",
    noteLabel: "Poznámka (viditelná pro kandidáta)",
    reasonHelp: (min: number, counter: string) =>
      `Alespoň ${min} ${plural("cs", min, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}. Kandidáti tento text uvidí, partneři ne. ${counter}.`,
    noteHelp: (counter: string) => `Nepovinné. Kandidáti tento text uvidí, partneři ne. ${counter}.`,
    review: "Zkontrolovat",
    result: (moved: number, skipped: number) => `Přesunuto: ${moved}, přeskočeno: ${skipped}`,
    dismiss: "Zavřít",
    reviewTitle: "Zkontrolujte hromadnou akci",
    candidates: (count: number) =>
      `${count} ${plural("cs", count, { one: "kandidát", few: "kandidáti", many: "kandidáta", other: "kandidátů" })}`,
    selectedCandidates: "Vybraní kandidáti",
    newStage: "Nová fáze",
    visibleToCandidate: "Viditelné pro kandidáta",
    noNote: "Bez poznámky",
    skipped:
      "Kandidáti, kteří se stáhli, a kandidáti, které nelze do této fáze přesunout z jejich aktuální fáze, se přeskočí. Každý přesunutý kandidát bude informován e-mailem; partner uvidí novou fázi, ale nikdy ne poznámku.",
    cancel: "Zrušit",
    confirm: "Potvrdit",
  },
} satisfies Translation<typeof en>;
