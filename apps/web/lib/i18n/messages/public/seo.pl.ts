import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./seo";

const B = BRAND_NAME;

export default {
  legalIndexDescription: `Aktualna wersja każdego dokumentu prawnego ${B} – regulaminu, polityki prywatności i zasad – z datą publikacji. Dokumenty są w języku angielskim.`,
  legalPageDescription: (title: string, version: number, date: string) =>
    `${title} (${B}): wersja ${version}, opublikowana ${date}. Dokument jest dostępny tylko w języku angielskim.`,
  recruitmentDirectory: {
    title: "Znajdź partnerów rekrutacyjnych",
    description: `Szukaj agencji rekrutacyjnych na ${B} według kraju docelowego, zawodu, kraju pochodzenia, branży, języka i rodzaju rekrutacji.`,
  },
  staffingDirectory: {
    title: "Znajdź partnerów pracy tymczasowej",
    description: `Szukaj agencji pracy tymczasowej na ${B} według obsługiwanego rynku, zawodu, kraju działalności, branży, rodzaju usług i wielkości kadry.`,
  },
  forPartners: {
    title: "Dla agencji rekrutacyjnych i agencji pracy tymczasowej",
    description: `Jak agencje rekrutacyjne i agencje pracy tymczasowej trafiają do katalogów ${B}, w których pracodawcy szukają partnerów.`,
  },
  jobOrdersDescription: `Jak pracodawcy na ${B} publikują zapotrzebowanie na pracowników jako zlecenia rekrutacyjne dla agencji i kto je widzi.`,
  findCompaniesDescription: `Jak agencje rekrutacyjne i agencje pracy tymczasowej na ${B} znajdują pracodawców z publiczną stroną firmy i otwartymi zleceniami.`,
  findWorkersDescription: `Jak pracodawcy i agencje na ${B} znajdują pracowników, którzy zgodzili się być widoczni, bez imion i danych kontaktowych.`,
  requestWorkersDescription: `Jak pracodawcy na ${B} proszą partnerów pracy tymczasowej o pracowników: zawód, liczba, miejsce i początek w jednej prośbie.`,
  rankingDescription: `Parametry, które decydują o kolejności partnerów rekrutacyjnych i pracy tymczasowej w wyszukiwarkach ${B}, i to, co nigdy o niej nie decyduje.`,
  corridorsDescription: `Skąd partnerzy rekrutacyjni i pracy tymczasowej na ${B} pozyskują pracowników i dla jakich krajów pracują, z dostępnymi pracownikami w przedziałach.`,
  corridor: {
    title: (source: string, destination: string) => `Korytarz kadrowy: ${source} – ${destination}`,
    description: (source: string, destination: string) =>
      `Partnerzy rekrutacyjni i pracy tymczasowej na ${B} w tym korytarzu. Kraj pochodzenia: ${source}. Kraj docelowy: ${destination}.`,
  },
  jobSearchDescription: (heading: string) => `${heading}: aktualne oferty pracodawców na ${B}, od najnowszych, z pracodawcą, miejscem i wynagrodzeniem.`,
  network: {
    title: (destination: string) => `Sieć kadrowa: ${destination}`,
    description: (destination: string) => `Partnerzy rekrutacyjni i pracy tymczasowej na ${B} według branży, zawodu i kraju. Kraj docelowy: ${destination}.`,
  },
  listSeparator: ", ",
  partner: {
    kinds: {
      recruitment_company: "agencja rekrutacyjna",
      staffing_company: "agencja pracy tymczasowej",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Siedziba: ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
      `${name} – ${kind}. Siedziba: ${basedIn}. Kraje pochodzenia pracowników: ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Siedziba: ${basedIn}. Kraje docelowe: ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name} – ${kind}. Siedziba: ${basedIn}. Kraje pochodzenia pracowników: ${sources}. Kraje docelowe: ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - firma, ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
    description: (name: string, country: string) => `Oferty pracy: ${name}. Kraj: ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `Oferty pracy: ${name}. Branża: ${industry}. Kraj: ${country}.`,
  },
} satisfies Translation<typeof en>;
