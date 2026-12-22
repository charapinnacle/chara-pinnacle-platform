import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-actions";

export default {
  reasons: {
    organization_suspended: "Ta organizacja jest zawieszona, więc nie może rozpocząć subskrypcji.",
    unknown_plan: "Tego planu nie można kupić online.",
    plan_not_sold: "Tego planu nie można kupić online.",
    plan_not_for_org_type: "Ten plan jest przeznaczony dla innego rodzaju firmy. Wybierz jeden z planów na stronie rozliczeń.",
    terms_not_published: "Warunki subskrypcji i rozliczeń nie są jeszcze dostępne. Spróbuj ponownie później.",
    terms_version_mismatch: "Warunki subskrypcji i rozliczeń się zmieniły. Odśwież stronę, aby przeczytać aktualną wersję.",
    trial_changed:
      "Bezpłatny okres próbny, który dotyczy twojej firmy, się zmienił. Przeczytaj zaktualizowane warunki powyżej, zaakceptuj je ponownie i kontynuuj.",
    already_subscribed: "Twoja organizacja ma już subskrypcję. Aby ją zmienić, użyj opcji „Zarządzaj rozliczeniami”.",
    no_customer: "Nie ma jeszcze konta rozliczeniowego do zarządzania.",
    portal_not_configured:
      "Zarządzanie rozliczeniami online nie jest jeszcze dostępne dla twojego rodzaju firmy. Skontaktuj się z nami, aby zmienić lub anulować plan.",
  },
  chooseBillingCountry: "Wybierz kraj rozliczenia.",
  checkVatId: "Sprawdź numer VAT UE.",
  checkRegistrationNumber: "Sprawdź numer rejestrowy firmy.",
  identifierRequired: "Podaj numer VAT UE lub numer rejestrowy firmy.",
  identifierLocked: "Po rozpoczęciu płatności przez firmę nie można już zmienić identyfikatora.",
  identifierSuspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej identyfikatora.",
  checkIdentifier: "Sprawdź identyfikator.",
  identifierNotSaved: "Nie udało się zapisać identyfikatora. Spróbuj ponownie.",
  billingFailure: "Nie udało się rozpocząć płatności. Nic nie zostało pobrane. Spróbuj ponownie.",
  paymentsUnavailable: "Płatności online nie są jeszcze dostępne.",
} satisfies Translation<typeof en>;
