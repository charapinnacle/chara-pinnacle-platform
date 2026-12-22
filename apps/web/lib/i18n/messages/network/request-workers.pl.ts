import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./request-workers";

export default {
  title: "Zamów pracowników",
  lead: "Pracodawcy proszą agencję pracy tymczasowej o pracowników w jednej prośbie: zawód, liczba pracowników, miejsce i termin rozpoczęcia. Agencja odpowiada w rozmowie na platformie.",
  howHeading: "Jak działa prośba",
  steps: [
    "Otwórz profil agencji pracy tymczasowej albo agencji rekrutacyjnej, która oferuje pracę tymczasową.",
    "Wybierz „Poproś o pracowników” i podaj zawód, liczbę pracowników, kraj i miasto oraz datę rozpoczęcia.",
    "Platforma zapisuje prywatny szkic zapotrzebowania i zaprasza do niego agencję. Uzupełniasz go i publikujesz, gdy jest gotowy.",
    "Agencja odpowiada w rozmowie, a po opublikowaniu zapotrzebowania składa swoją odpowiedź.",
  ],
  who: "Prośby wysyłają właściciele i administratorzy pracodawcy z płatnym planem. Każda prośba liczy się jako jedna wiadomość w ramach planu.",
  findStaffing: "Znajdź partnerów pracy tymczasowej",
  fairHeading: "Uczciwa rekrutacja",
  fair: "Pracownicy nigdy nie płacą opłat rekrutacyjnych ani związanych z nimi kosztów. Agencje pracy tymczasowej na platformie zobowiązały się do tego, a prośby nigdy nie dotyczą płci, wieku, narodowości ani innych cech osobistych.",
} satisfies Translation<typeof en>;
