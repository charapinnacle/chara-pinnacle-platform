import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./pricing-page";

const B = BRAND_NAME;

export default {
  title: `Wybierz, jak chcesz się rozwijać z ${B}`,
  workers: "Pracownicy",
  alwaysFree: "Zawsze bezpłatnie",
  workersNeverPay: "Pracownicy nigdy nie płacą za utworzenie profilu, wyszukiwanie ofert ani aplikowanie.",
  workerFeatures: ["Profil pracownika", "CHARA Passport", "Wyszukiwanie ofert", "Aplikowanie", "Zapisywanie ofert", "Zarządzanie aplikacjami"],
  createWorkerProfile: "Utwórz profil pracownika",
  companies: "Firmy",
  types: {
    employer: { tab: "Pracodawcy", list: "Plany dla pracodawców" },
    recruitment_company: { tab: "Agencje rekrutacyjne", list: "Plany dla agencji rekrutacyjnych" },
    staffing_company: { tab: "Agencje pracy tymczasowej", list: "Plany dla agencji pracy tymczasowej" },
  },
  tabsLabel: "Plany według rodzaju firmy",
  unavailableTitle: "Cennik jest obecnie niedostępny",
  unavailableText: "Skontaktuj się z nami, aby poznać aktualne plany i ceny.",
  startHiring: "Zacznij zatrudniać",
  createCompanyAccount: "Załóż konto firmowe",
  contactUs: "Skontaktuj się z nami",
  goodToKnow: "Warto wiedzieć",
  freeVacancies: (count: number) =>
    `Każdy pracodawca publikuje bezpłatnie ${plural("pl", count, {
      one: "pierwszą ofertę",
      few: `pierwsze ${count} oferty`,
      many: `pierwszych ${count} ofert`,
      other: `pierwszych ${count} oferty`,
    })}. Publikowanie kolejnych wymaga płatnego planu.`,
  pricesExcludeVat: "Wszystkie ceny nie zawierają VAT.",
  paidPlanNotVerified: "Płatny plan nie sprawia, że organizacja staje się zweryfikowana, ani nie przesuwa jej ofert wyżej w wynikach wyszukiwania.",
  partnerPlans:
    "Płatny plan nie sprawia, że agencja rekrutacyjna lub agencja pracy tymczasowej staje się zweryfikowana, ani nie przesuwa jej wyżej w katalogach partnerów. Plany dla firm obejmują jeden bezpłatny okres próbny na każdy podmiot prawny, niezależnie od rodzaju firmy.",
  subscriptionTerms: (document: string) => `Warunki subskrypcji opisuje dokument <link>${document}</link>.`,
} satisfies Translation<typeof en>;
