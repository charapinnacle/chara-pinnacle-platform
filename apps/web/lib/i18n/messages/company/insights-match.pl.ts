import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match";

export default {
  intro:
    "Powiedz nam, czego potrzebujesz, i zobacz pracowników oraz firmy partnerskie na platformie, które do tego pasują, wraz z uzasadnieniem. Dopasowanie korzysta z uporządkowanych danych profili i ogłoszeń według udokumentowanych reguł, takich samych dla każdej firmy.",
  runGone: "To dopasowanie nie jest już dostępne. Dopasowania są przechowywane przez 90 dni; uruchom je ponownie poniżej.",
  unavailableForOrg: "CHARA Match nie jest dostępny dla tej organizacji.",
  kindLabels: { worker: "Pracownicy", recruitment_partner: "Partnerzy rekrutacyjni", staffing_partner: "Partnerzy pracy tymczasowej" },
  noMatches: {
    worker: "Brak pasujących pracowników",
    recruitment_partner: "Brak pasujących partnerów rekrutacyjnych",
    staffing_partner: "Brak pasujących partnerów pracy tymczasowej",
  },
  disclaimer:
    "Dopasowania opierają się na danych profilowych wprowadzonych przez pracowników i firmy. Nie gwarantują dostępności ani udanego zatrudnienia.",
  whyThisMatch: "Dlaczego to dopasowanie",
  score: (score: number) => `Wynik dopasowania: ${formatCount(score, "pl")} na 100`,
  matches: "Dopasowania",
  workersLater: "Profile pracowników składające się na tę liczbę będzie można zobaczyć, gdy wyszukiwanie pracowników będzie dostępne na platformie.",
  unavailable: "Te dopasowania nie są dostępne dla tej organizacji.",
  tryAnother: "Spróbuj innego zawodu, kraju docelowego lub rodzaju rekrutacji.",
  showMore: "Pokaż więcej dopasowań",
  backToFirst: "Wróć do pierwszej strony",
  networkTitle: "Potencjalna sieć kadrowa",
  noWorkforce: "Ci partnerzy nie wskazali jeszcze dostępnych pracowników na datę rozpoczęcia",
  workforceListed: (range: string) => `Pracownicy wskazani przez tych partnerów jako dostępni: ${range}`,
  sourceCountries: (names: string) => `Dostępne kraje pochodzenia: ${names}`,
  noSourceCountries: "Nie podano jeszcze krajów pochodzenia",
  viewMatches: "Zobacz dopasowania",
  fewerMatchingWorkers: (threshold: number) => `Pasujący pracownicy: mniej niż ${formatCount(threshold, "pl")}`,
  matchingWorkers: (count: number) => `Pasujący pracownicy: ${formatCount(count, "pl")}`,
  recruitmentPartners: (count: number) => `Partnerzy rekrutacyjni: ${formatCount(count, "pl")}`,
  staffingPartners: (count: number) => `Partnerzy pracy tymczasowej: ${formatCount(count, "pl")}`,
  points: (points: number) =>
    `${formatCount(points, "pl")} ${plural("pl", points, { one: "punkt", few: "punkty", many: "punktów", other: "punktu" })}`,
  reasons: {
    worksAs: (occupation: string) => `Zawód: ${occupation}`,
    supplies: (occupation: string) => `Dostarcza pracowników: ${occupation}`,
    mayWorkIn: (countries: string) => `Prawo do pracy: ${countries}`,
    wantsToWorkIn: (countries: string) => `Preferowane kraje pracy: ${countries}`,
    serves: (countries: string) => `Obsługiwane kraje: ${countries}`,
    sourcesFrom: (countries: string) => `Kraje pozyskiwania pracowników: ${countries}`,
    worksIn: (industry: string) => `Branża: ${industry}`,
    workforceByStart: (range: string) => `Pracownicy wskazani jako dostępni na datę rozpoczęcia: ${range}`,
    availableNow: "Dostępny od zaraz",
    availableFrom: (date: string) => `Dostępny od ${date}`,
  },
} satisfies Translation<typeof en>;
