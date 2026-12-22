import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-licences-refusals";

export default {
  releaseOff: "Obecnie nie można zmieniać licencji.",
  suspended: "Ta organizacja jest zawieszona, więc nie można zmieniać jej licencji.",
  gone: "Ta licencja już nie istnieje.",
  dateOutOfRange: "Wybierz dzisiejszą lub późniejszą datę z dozwolonego zakresu.",
  numberFormatThisCountry: "Numer nie odpowiada zwykłemu formatowi numerów licencji w tym kraju",
  duplicateNumber: "Ten numer dla tego kraju został już dodany.",
  invalidFile: "Wybierz plik PDF, JPG lub PNG o rozmiarze do 15 MB.",
  notScanned: "Tego pliku nie można pobrać, dopóki nie zostanie sprawdzony.",
  rateLimited: "W krótkim czasie otwarto zbyt wiele plików. Poczekaj minutę i spróbuj ponownie.",
} satisfies Translation<typeof en>;
