import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-pipeline";

export default {
  select: (name: string) => `Pasirinkti: ${name}`,
  board: "Lenta",
  column: (stage: string, count: number) => `${stage}, ${count}`,
  noCandidates: "Kandidatų nėra",
  submittedCandidates: "Pateikti kandidatai",
  bulk: {
    notChanged: "Etapas nepakeistas",
    decline: (stage: string) => `Atmesti („${stage}“)`,
    moveTo: (stage: string) => `Perkelti į etapą „${stage}“`,
    label: "Masiniai veiksmai",
    selected: (count: number) => `Pasirinkta: ${count}`,
    action: "Veiksmas",
    selectFirst: "Pirmiausia pasirinkite kandidatus",
    selectionRange: (max: number) => `Pasirinkite nuo 1 iki ${max} kandidatų`,
    chooseAction: "Pasirinkite veiksmą",
    reasonLabel: "Priežastis (matoma kandidatui)",
    chooseReason: "Pasirinkite priežastį",
    otherReasonLabel: "Kita priežastis (matoma kandidatui)",
    noteLabel: "Pastaba (matoma kandidatui)",
    reasonHelp: (min: number, counter: string) => `Mažiausiai ${min} simb. Kandidatai šį tekstą matys, partneriai – ne. ${counter}.`,
    noteHelp: (counter: string) => `Neprivaloma. Kandidatai šį tekstą matys, partneriai – ne. ${counter}.`,
    review: "Peržiūrėti",
    result: (moved: number, skipped: number) => `Perkelta: ${moved}, praleista: ${skipped}`,
    dismiss: "Uždaryti",
    reviewTitle: "Peržiūrėkite masinį veiksmą",
    candidates: (count: number) =>
      `${count} ${plural("lt", count, { one: "kandidatas", few: "kandidatai", many: "kandidato", other: "kandidatų" })}`,
    selectedCandidates: "Pasirinkti kandidatai",
    newStage: "Naujas etapas",
    visibleToCandidate: "Matoma kandidatui",
    noNote: "Pastabos nėra",
    skipped:
      "Pasitraukę kandidatai ir kandidatai, kurių negalima perkelti į šį etapą iš dabartinio, praleidžiami. Kiekvienam perkeltam kandidatui pranešama el. paštu; partneris mato naują etapą, bet niekada nemato pastabos.",
    cancel: "Atšaukti",
    confirm: "Patvirtinti",
  },
} satisfies Translation<typeof en>;
