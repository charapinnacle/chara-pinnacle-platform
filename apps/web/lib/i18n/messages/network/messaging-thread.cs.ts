import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-thread";

export default {
  block: {
    blockFailed: "Konverzace nebyla zablokována",
    unblockFailed: "Konverzace nebyla odblokována",
    unblocked: "Konverzace odblokována",
    unblock: "Odblokovat konverzaci",
    block: "Zablokovat konverzaci",
    title: "Zablokovat tuto konverzaci?",
    body: (counterpart: string) =>
      `Vy ani ${counterpart} nebudete moci posílat zprávy, dokud konverzaci neodblokujete. Historie zůstane čitelná pro obě strany a ${counterpart} se nedozví, kdo ji zablokoval. Chcete-li nahlásit zprávu, použijte „Nahlásit“ vedle ní.`,
    cancel: "Zrušit",
    blocked: "Konverzace zablokována",
  },
  thread: {
    earlierFailed: "Starší zprávy se nepodařilo načíst",
    heading: "Zprávy",
    showEarlier: "Zobrazit starší zprávy",
    log: (counterpart: string) => `Zprávy v konverzaci: ${counterpart}`,
    empty: "Zatím žádné zprávy. Napište první níže.",
    hiddenTitle: "Skryto moderováním.",
    hiddenBody: "Druhá strana tuto zprávu už nevidí.",
    seeReasons: "Zobrazit důvody a jak podat odvolání",
    report: "Nahlásit",
    reportMessage: (sender: string, time: string) => `Nahlásit zprávu: ${sender}, ${time}`,
  },
  list: {
    label: "Konverzace",
    closed: "Uzavřeno pro nové zprávy",
    nameWithUnread: (name: string, unread: number) => `${name}, nepřečtené: ${unread}`,
    unread: (unread: number) => `Nepřečtené: ${unread}`,
  },
  button: {
    openFailed: "Konverzaci se nepodařilo otevřít",
    message: "Napsat",
    messageTo: (recipient: string) => `Napsat zprávu: ${recipient}`,
  },
  composer: {
    failure: "Zpráva nebyla odeslána",
    form: "Napsat zprávu",
    label: (recipient: string) => `Zpráva pro: ${recipient}`,
    keys: "Enter začne nový řádek; Ctrl+Enter odešle.",
    askOwner: "Požádejte vlastníka nebo správce o přechod na vyšší tarif.",
    noFiles: "Ve zprávách nelze posílat soubory. Dokumenty se sdílejí přes CHARA Passport.",
    send: "Odeslat",
  },
} satisfies Translation<typeof en>;
