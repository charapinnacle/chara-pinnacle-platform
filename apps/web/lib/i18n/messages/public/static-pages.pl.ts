import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./static-pages";

const B = BRAND_NAME;

export default {
  home: { title: `${B} — globalna sieć pracy`, description: `${B} łączy pracowników i pracodawców: jeden profil, aktualne oferty i każda aplikacja śledzona aż do decyzji.` },
  jobs: { title: `Znajdź pracę — ${B}`, description: `Przeszukuj oferty pracodawców na ${B} według kraju, zawodu, branży, wynagrodzenia, zakwaterowania i wsparcia wizowego.` },
  pricing: { title: `Cennik — ${B}`, description: `${B} jest bezpłatny dla pracowników. Zobacz plany i ceny dla pracodawców, którzy publikują oferty i oceniają kandydatów.` },
  howItWorks: { title: `Jak działa ${B}`, description: `Jak pracownicy i pracodawcy korzystają z ${B} krok po kroku: od profilu i wyszukiwania do aplikacji i decyzji.` },
  employers: { title: `Dla pracodawców — ${B}`, description: `Zatrudniaj przez ${B}: opublikuj ofertę, oceniaj kandydatów w jednym procesie i informuj ich na każdym etapie.` },
  trustSafety: { title: `Zaufanie i bezpieczeństwo — ${B}`, description: `Jak ${B} traktuje oferty, dokumenty i skargi: prywatne dokumenty, moderowane oferty i jawne zasady dla wszystkich.` },
  about: { title: `O nas — ${B}`, description: `Czym jest ${B}, co daje pracownikom i pracodawcom oraz gdzie znaleźć firmę, która prowadzi platformę.` },
  contact: { title: `Kontakt — ${B}`, description: `Jak skontaktować się z ${B}, kontakt w sprawie prywatności i ochrony danych oraz gdzie zgłosić skargę na ofertę.` },
  imprint: { title: `Nota prawna — ${B}`, description: `Dane prawne firmy prowadzącej ${B}: nazwa, adres, rejestracja i dane kontaktowe.` },
} satisfies Translation<typeof en>;
