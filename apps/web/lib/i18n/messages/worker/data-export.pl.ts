import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./data-export";

export default {
  title: "Pobierz moje dane",
  sectionTitle: "Kopia twoich danych",
  sectionDescription:
    "Jeden plik z danymi, które o tobie przechowujemy: kontem, profilem, dokumentami, aplikacjami, zgodami, powiadomieniami i aktywnością, w formacie do odczytu maszynowego (JSON).",
  readyAnnouncement: "Twoje dane są gotowe do pobrania.",
  couldNotRequest: "Nie udało się zamówić twoich danych",
  takingAWhile: "Przygotowanie twoich danych trwa dłużej. Wyślemy ci e-mail, gdy będą gotowe.",
  nextRequest: (date: string) => `Nowy eksport możesz zamówić od ${date}.`,
  confirmTitle: "Przygotować kopię twoich danych?",
  confirmBody:
    "Umieścimy twoje dane w jednym pliku. Może to potrwać kilka minut. Gdy plik będzie gotowy, wyślemy ci e-mail, a przez kilka dni będzie można go pobrać tutaj.",
  cancel: "Anuluj",
  preparingToast: "Przygotowujemy twoje dane",
  prepare: "Przygotuj moje dane",
  yourExports: "Twoje eksporty",
  noExports: "Brak eksportów",
  noExportsDescription: "Zamówiona kopia pojawi się tutaj, gdy będzie gotowa.",
  couldNotDownload: "Nie udało się pobrać twoich danych",
  requestedOn: (date: string) => `Zamówiono ${date}`,
  availableUntil: (date: string) => `Dostępna do ${date}`,
  failed: "Podczas przygotowywania tej kopii coś poszło nie tak. Zamów nową.",
  willEmail: "Wyślemy ci e-mail, gdy będzie gotowa.",
  downloadStarting: "Pobieranie się rozpoczyna",
  download: "Pobierz",
  exportOf: (date: string) => `eksport z ${date}`,
  states: { preparing: "W przygotowaniu", ready: "Gotowe do pobrania", expired: "Wygasło", failed: "Nie udało się przygotować" },
  pending: "Eksport jest już przygotowywany. Wyślemy ci e-mail, gdy będzie gotowy.",
  recent: "Niedawno zamówiono eksport. Spróbuj ponownie później.",
  notIncluded: (count: number) =>
    plural("pl", count, {
      one: `${count} dokument nie został dołączony (zob. README.txt)`,
      few: `${count} dokumenty nie zostały dołączone (zob. README.txt)`,
      many: `${count} dokumentów nie zostało dołączonych (zob. README.txt)`,
      other: `${count} dokumentu nie dołączono (zob. README.txt)`,
    }),
  unavailable: "Eksport danych jest obecnie niedostępny.",
  noLongerAvailable: "Ten eksport nie jest już dostępny. Zamów nowy.",
  tooManyFiles: "W krótkim czasie otwarto zbyt wiele plików. Odczekaj minutę i spróbuj ponownie.",
} satisfies Translation<typeof en>;
