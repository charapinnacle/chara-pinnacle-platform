import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-vacancy";

export default {
  occupation: "Zawód",
  industry: "Branża",
  location: "Lokalizacja",
  employmentType: "Rodzaj zatrudnienia",
  experience: "Doświadczenie",
  salary: "Wynagrodzenie",
  notStated: "Nie podano",
  accommodation: "Zakwaterowanie",
  visaSupport: "Wsparcie wizowe",
  recruitment: "Preferowani kandydaci",
  published: "Opublikowano",
  yes: "Tak",
  no: "Nie",
  description: "Opis",
  basedIn: (country: string) => `Siedziba: ${country}`,
  industryOf: (industry: string) => `Branża: ${industry}`,
  previewNote: "Przyciski Aplikuj teraz i Zapisz ofertę zadziałają po opublikowaniu oferty.",
  appliedOn: (date: string, stage: string) => `Data aplikacji: ${date}, etap: ${stage}`,
  viewApplication: "Zobacz swoją aplikację",
  withdrew: "Twoja aplikacja została wycofana",
  applyAgain: "Aplikuj ponownie",
  onlyCandidates: "Aplikować na oferty i zapisywać je mogą tylko kandydaci.",
  visitorNote: "Aby aplikować lub zapisać ofertę, zaloguj się jako kandydat, a potem wrócisz do tej oferty.",
} satisfies Translation<typeof en>;
