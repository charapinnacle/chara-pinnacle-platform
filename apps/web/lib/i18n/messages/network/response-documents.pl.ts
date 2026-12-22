import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-documents";

export default {
  scan: { pending: "Sprawdzany", skipped: "Gotowy", clean: "Gotowy", rejected: "Odrzucony: nieprawidłowy plik PDF" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "Nie udało się wysłać pliku.",
  sendTimeout: (fileName: string) => `${fileName}: wysyłanie trwało zbyt długo, więc zostało przerwane. Sprawdź połączenie i spróbuj ponownie.`,
  sendFailed: (fileName: string) => `${fileName}: nie udało się wysłać pliku. Spróbuj ponownie.`,
  sentChecking: (fileName: string) => `${fileName}: wysłano, plik jest sprawdzany.`,
  removed: (fileName: string) => `${fileName}: usunięto.`,
  notRemoved: "Nie usunięto dokumentu",
  notRemovedTryAgain: "Nie usunięto dokumentu. Spróbuj ponownie.",
  legend: "Dokumenty uzupełniające (opcjonalnie)",
  description: (limit: string) => `${limit}: pliki PDF do 15 MB każdy. Otworzyć je mogą tylko członkowie pracodawcy i twoja firma.`,
  attached: "Załączone dokumenty",
  remove: "Usuń",
  sending: (fileName: string) => `Wysyłanie: ${fileName}`,
  addFiles: "Dodaj pliki PDF",
  stillChecking: "Plik jest jeszcze sprawdzany. Jeśli to się nie zmieni, usuń go i dodaj plik ponownie.",
  checkAgain: "Sprawdź ponownie",
  notOpened: "Nie udało się otworzyć dokumentu",
  notOpenedTryAgain: "Nie udało się otworzyć dokumentu. Spróbuj ponownie.",
  none: "Brak dokumentów uzupełniających.",
  list: "Dokumenty uzupełniające",
  open: "Otwórz",
} satisfies Translation<typeof en>;
