import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-thread";

export default {
  block: {
    blockFailed: "Pokalbis neužblokuotas",
    unblockFailed: "Pokalbis neatblokuotas",
    unblocked: "Pokalbis atblokuotas",
    unblock: "Atblokuoti pokalbį",
    block: "Blokuoti pokalbį",
    title: "Blokuoti šį pokalbį?",
    body: (counterpart: string) =>
      `Nei jūs, nei ${counterpart} negalėsite čia siųsti žinučių, kol jo neatblokuosite. Istorija lieka matoma abiem pusėms, o ${counterpart} nesužinos, kas jį užblokavo. Norėdami pranešti apie žinutę, spauskite „Pranešti“ šalia jos.`,
    cancel: "Atšaukti",
    blocked: "Pokalbis užblokuotas",
  },
  thread: {
    earlierFailed: "Ankstesnių žinučių nepavyko įkelti",
    heading: "Žinutės",
    showEarlier: "Rodyti ankstesnes žinutes",
    log: (counterpart: string) => `Pokalbio žinutės: ${counterpart}`,
    empty: "Žinučių dar nėra. Parašykite pirmąją žemiau.",
    hiddenTitle: "Paslėpta moderuojant.",
    hiddenBody: "Kita pusė šios žinutės nebemato.",
    seeReasons: "Priežastys ir kaip apskųsti sprendimą",
    report: "Pranešti",
    reportMessage: (sender: string, time: string) => `Pranešti apie žinutę: ${sender}, ${time}`,
  },
  list: {
    label: "Pokalbiai",
    closed: "Uždaryta naujoms žinutėms",
    nameWithUnread: (name: string, unread: number) => `${name}, neperskaitytų: ${unread}`,
    unread: (unread: number) => `Neperskaitytų: ${unread}`,
  },
  button: {
    openFailed: "Pokalbio nepavyko atidaryti",
    message: "Rašyti",
    messageTo: (recipient: string) => `Rašyti žinutę: ${recipient}`,
  },
  composer: {
    failure: "Žinutė neišsiųsta",
    form: "Rašyti žinutę",
    label: (recipient: string) => `Žinutė gavėjui: ${recipient}`,
    keys: "Enter – nauja eilutė; Ctrl+Enter – siųsti.",
    askOwner: "Paprašykite savininko ar administratoriaus atnaujinti planą.",
    noFiles: "Žinutėmis negalima siųsti failų. Dokumentai bendrinami per CHARA Passport.",
    send: "Siųsti",
  },
} satisfies Translation<typeof en>;
