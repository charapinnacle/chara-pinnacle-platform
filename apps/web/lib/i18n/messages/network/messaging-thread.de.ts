import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-thread";

export default {
  block: {
    blockFailed: "Die Unterhaltung wurde nicht blockiert",
    unblockFailed: "Die Blockierung wurde nicht aufgehoben",
    unblocked: "Blockierung aufgehoben",
    unblock: "Blockierung aufheben",
    block: "Unterhaltung blockieren",
    title: "Diese Unterhaltung blockieren?",
    body: (counterpart: string) =>
      `Weder Sie noch ${counterpart} können hier Nachrichten senden, bis Sie die Blockierung aufheben. Der Verlauf bleibt für beide Seiten lesbar, und ${counterpart} erfährt nicht, wer blockiert hat. Um eine Nachricht zu melden, verwenden Sie „Melden“ daneben.`,
    cancel: "Abbrechen",
    blocked: "Unterhaltung blockiert",
  },
  thread: {
    earlierFailed: "Die früheren Nachrichten konnten nicht geladen werden",
    heading: "Nachrichten",
    showEarlier: "Frühere Nachrichten anzeigen",
    log: (counterpart: string) => `Nachrichten mit ${counterpart}`,
    empty: "Noch keine Nachrichten. Schreiben Sie unten die erste.",
    hiddenTitle: "Durch Moderation ausgeblendet.",
    hiddenBody: "Die andere Seite sieht diese Nachricht nicht mehr.",
    seeReasons: "Gründe und Widerspruchsmöglichkeit ansehen",
    report: "Melden",
    reportMessage: (sender: string, time: string) => `Nachricht von ${sender} melden, ${time}`,
  },
  list: {
    label: "Unterhaltungen",
    closed: "Für neue Nachrichten geschlossen",
    nameWithUnread: (name: string, unread: number) => `${name}, ${unread} ungelesen`,
    unread: (unread: number) => `${unread} ungelesen`,
  },
  button: {
    openFailed: "Die Unterhaltung konnte nicht geöffnet werden",
    message: "Nachricht",
    messageTo: (recipient: string) => `Nachricht an ${recipient}`,
  },
  composer: {
    failure: "Die Nachricht wurde nicht gesendet",
    form: "Nachricht schreiben",
    label: (recipient: string) => `Nachricht an ${recipient}`,
    keys: "Enter beginnt eine neue Zeile; Strg+Enter sendet.",
    askOwner: "Bitten Sie einen Inhaber oder Administrator, auf einen höheren Tarif zu wechseln.",
    noFiles: "Dateien können nicht in Nachrichten gesendet werden. Dokumente werden über den CHARA Passport geteilt.",
    send: "Senden",
  },
} satisfies Translation<typeof en>;
