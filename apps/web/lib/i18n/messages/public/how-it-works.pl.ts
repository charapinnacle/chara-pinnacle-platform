import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./how-it-works";

const B = BRAND_NAME;

export default {
  title: `Jak działa ${B}`,
  lead: "Jedno miejsce, w którym pracownicy znajdują oferty pracy, a pracodawcy kandydatów.",
  forWorkers: "Dla pracowników",
  forEmployers: "Dla pracodawców",
  workerSteps: [
    { title: "Utwórz profil", text: "Załóż konto i uzupełnij profil: zawód, umiejętności, języki, doświadczenie i dokumenty." },
    { title: "Szukaj ofert pracy", text: "Przeszukuj aktualne oferty według kraju, zawodu, branży, wynagrodzenia i innych kryteriów." },
    { title: "Aplikuj", text: "Aplikuj na ofertę i wybierz, które dokumenty może zobaczyć pracodawca." },
    { title: "Śledź swoją aplikację", text: "Śledź każdą aplikację na swojej ścieżce postępów, aż pracodawca podejmie decyzję." },
  ],
  employerSteps: [
    { title: "Zarejestruj się", text: "Zarejestruj swoją organizację i zaproś zespół." },
    { title: "Opublikuj", text: "Opublikuj ofertę z miejscem pracy, wynagrodzeniem i warunkami." },
    {
      title: "Oceniaj kandydatów",
      text: "Przeglądaj kandydatów, przesuwaj ich przez etapy rekrutacji i wybieraj najlepszych na krótką listę.",
    },
    {
      title: "Wybierz plan",
      text: "Wybierz plan na stronie rozliczeń swojej organizacji, gdy potrzebujesz więcej ofert lub członków zespołu.",
    },
  ],
} satisfies Translation<typeof en>;
