import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-profile";

export default {
  title: "Profil kadrowy",
  description:
    "Pracodawcy i zlecenia rekrutacyjne docierają do ciebie na podstawie krajów, w których działasz, i tego, co oferujesz. Gdy twoja firma zostanie opublikowana w katalogu, każdy zobaczy te informacje w twoim profilu.",
  previewLink: "Podgląd profilu publicznego",
  boostLink: "Wyróżnij swój profil",
  sections: {
    whereYouServe: "Gdzie działasz",
    whatYouOffer: "Co oferujesz",
    licences: "Licencje",
    recruitingCapacity: "Możliwości rekrutacyjne",
    availableWorkforce: "Dostępni pracownicy",
    standardTerms: "Standardowe warunki",
    trackRecord: "Dorobek",
  },
  whereYouServeDescription: "Skąd pochodzą twoi pracownicy i gdzie ich umieszczasz.",
  offerRecruitDescription: "Zawody, do których rekrutujesz, i sposób twojej pracy.",
  offerSupplyDescription: "Zawody, w których dostarczasz pracowników, i sposób twojej pracy.",
  licencesRecruitDescription: `Licencja lub wpis do rejestru, które posiadasz dla każdego kraju, w którym rekrutujesz. Do czasu udostępnienia weryfikacji widoczne tylko dla zespołu ${BRAND_NAME}.`,
  licencesSupplyDescription: `Licencja lub wpis do rejestru, które posiadasz dla każdego kraju, w którym dostarczasz pracowników. Do czasu udostępnienia weryfikacji widoczne tylko dla zespołu ${BRAND_NAME}.`,
  availabilityRecruitDescription: (days: number) =>
    `Kandydaci, których możesz przedstawić i zrekrutować, według zawodu i kraju pochodzenia. Zalogowani użytkownicy widzą każdy wpis potwierdzony w ciągu ostatnich ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}.`,
  availabilitySupplyDescription: (days: number) =>
    `Pracownicy zatrudnieni u ciebie, których możesz dostarczyć, według zawodu i kraju pochodzenia. Zalogowani użytkownicy widzą każdy wpis potwierdzony w ciągu ostatnich ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}.`,
  termsDescription: "Opłata, którą zwykle pobierasz, widoczna w twoim profilu publicznym. Każda odpowiedź na zlecenie rekrutacyjne podaje własną opłatę.",
  recordDescription: "Co twoja firma dotąd osiągnęła, widoczne w twoim profilu publicznym tak, jak to podajesz.",
  terms: {
    occupations: "Zawody",
    industries: "Branże",
    languages: "Języki",
    recruitmentType: "Rodzaj rekrutacji",
    supplyType: "Rodzaj dostarczania pracowników",
    staffingTypes: "Formy zatrudnienia",
    companySize: "Wielkość firmy",
    yearFounded: "Rok założenia",
  },
  notGiven: "Jeszcze nie podano.",
  noTerms: "Nie podano standardowych warunków",
  noRecord: "Nie podano dorobku",
  hires: (count: number) => `Zatrudnienia przez ${BRAND_NAME}: ${formatCount(count, "pl")}`,
  hiresNote: `(liczone przez ${BRAND_NAME} na podstawie odpowiedzi wybranych przez pracodawców)`,
  previewTitle: "Podgląd profilu",
  previewPublic: "Podgląd – to twój profil publiczny. <link>Otwórz stronę publiczną</link>",
  previewNotPublic: "Podgląd – profil niepubliczny. Pracodawcy i odwiedzający zobaczą go, gdy twoja firma zostanie opublikowana w katalogu.",
  backToProfile: "Wróć do profilu kadrowego",
} satisfies Translation<typeof en>;
