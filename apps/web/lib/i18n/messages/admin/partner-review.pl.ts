import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-review";

export default {
  infoSteps: {
    company: "Dane firmy",
    where_you_serve: "Gdzie działasz i co oferujesz",
    commitments: "Zobowiązanie „płaci pracodawca”",
    licences: "Licencje",
  },
  reviewUsuallyTakes: (days: number) =>
    `Sprawdzenie trwa zwykle ${days} ${plural("pl", days, { one: "dzień roboczy", few: "dni robocze", many: "dni roboczych", other: "dnia roboczego" })}.`,
  reviewChecks: ["Nazwa twojej firmy i numer rejestrowy", "Twoja strona internetowa", "Zadeklarowane przez ciebie licencje"],
  resubmitLabel: "Informacje, o które prosił nasz zespół, są zaktualizowane lub nie wymagają zmian.",
  resubmitRequired: "Potwierdź, że informacje, o które prosił nasz zespół, są zaktualizowane lub nie wymagają zmian.",
  chooseStep: "Wybierz krok do ponownego otwarcia.",
  registrationClosed: "Rejestracja agencji rekrutacyjnych i agencji pracy tymczasowej jest obecnie zamknięta.",
  organizationSuspended: "Ta organizacja jest zawieszona, więc nie można jej przesłać do sprawdzenia.",
  missingFields: {
    legal_entity_identifier: "Dodaj numer rejestrowy firmy, numer VAT lub inny identyfikator, a potem prześlij ponownie.",
    sources_from: "Wybierz co najmniej jeden kraj, z którego pozyskujesz pracowników, a potem prześlij ponownie.",
    serves_market: "Wybierz co najmniej jeden kraj, który obsługujesz, a potem prześlij ponownie.",
    occupations: "Wybierz co najmniej jeden zawód, w którym rekrutujesz lub dostarczasz pracowników, a potem prześlij ponownie.",
    recruitment_type: "Wybierz rodzaj rekrutacji, a potem prześlij ponownie.",
    staffing_types: "Wybierz co najmniej jeden rodzaj pracy tymczasowej, a potem prześlij ponownie.",
    employer_pays_commitment: "Właściciel musi zaakceptować aktualne zobowiązanie „płaci pracodawca”, a potem prześlij ponownie.",
    agency_licence: "Dodaj aktualną licencję na działalność rekrutacyjną lub pracy tymczasowej, a potem prześlij ponownie.",
    workforce_listing: "Dodaj co najmniej jedną grupę pracowników, których możesz dostarczyć, a potem prześlij ponownie.",
  },
} satisfies Translation<typeof en>;
