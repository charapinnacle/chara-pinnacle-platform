import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-thread";

export default {
  block: {
    blockFailed: "Nie zablokowano rozmowy",
    unblockFailed: "Nie odblokowano rozmowy",
    unblocked: "Odblokowano rozmowę",
    unblock: "Odblokuj rozmowę",
    block: "Zablokuj rozmowę",
    title: "Zablokować tę rozmowę?",
    body: (counterpart: string) =>
      `Ani ty, ani ${counterpart} nie możecie tu wysyłać wiadomości, dopóki jej nie odblokujesz. Historia pozostaje widoczna dla obu stron, a ${counterpart} nie dowie się, kto ją zablokował. Aby zgłosić wiadomość, użyj opcji „Zgłoś” obok niej.`,
    cancel: "Anuluj",
    blocked: "Zablokowano rozmowę",
  },
  thread: {
    earlierFailed: "Nie udało się wczytać wcześniejszych wiadomości",
    heading: "Wiadomości",
    showEarlier: "Pokaż wcześniejsze wiadomości",
    log: (counterpart: string) => `Wiadomości w rozmowie: ${counterpart}`,
    empty: "Nie ma jeszcze wiadomości. Napisz pierwszą poniżej.",
    hiddenTitle: "Ukryto w ramach moderacji.",
    hiddenBody: "Druga strona nie widzi już tej wiadomości.",
    seeReasons: "Zobacz powody i jak złożyć odwołanie",
    report: "Zgłoś",
    reportMessage: (sender: string, time: string) => `Zgłoś wiadomość: ${sender}, ${time}`,
  },
  list: {
    label: "Rozmowy",
    closed: "Zamknięta dla nowych wiadomości",
    nameWithUnread: (name: string, unread: number) => `${name}, nieprzeczytane: ${unread}`,
    unread: (unread: number) => `Nieprzeczytane: ${unread}`,
  },
  button: {
    openFailed: "Nie udało się otworzyć rozmowy",
    message: "Napisz",
    messageTo: (recipient: string) => `Napisz wiadomość: ${recipient}`,
  },
  composer: {
    failure: "Nie wysłano wiadomości",
    form: "Napisz wiadomość",
    label: (recipient: string) => `Wiadomość – odbiorca: ${recipient}`,
    keys: "Enter zaczyna nowy wiersz; Ctrl+Enter wysyła.",
    askOwner: "Poproś właściciela lub administratora o zmianę planu na wyższy.",
    noFiles: "W wiadomościach nie można wysyłać plików. Dokumenty udostępnia się przez CHARA Passport.",
    send: "Wyślij",
  },
} satisfies Translation<typeof en>;
