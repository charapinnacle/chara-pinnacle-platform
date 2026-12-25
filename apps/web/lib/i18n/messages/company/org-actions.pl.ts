import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-actions";

export default {
  organizationLimitReached: "Osiągnięto maksymalną liczbę organizacji, które może mieć jedno konto.",
  checkValue: "Sprawdź tę wartość.",
  partnerTypeUnavailable: "Rejestracja agencji rekrutacyjnych i agencji pracy tymczasowej jest obecnie zamknięta.",
  legalNameLocked: "Nazwy prawnej nie można zmienić po rozpoczęciu płatności za firmę.",
  profileSuspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej profilu.",
  imageNotArrived: "Obraz nie dotarł. Wybierz go ponownie.",
  companyPageReleaseOff: "Strony firmy nie można teraz zmienić.",
  companyPageSuspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej strony firmy.",
  teamRefusals: {
    use_transfer_ownership: "Tutaj nie można zmienić właściciela. Zamiast tego przekaż rolę właściciela.",
    cannot_remove_owner: "Nie można usunąć właściciela. Najpierw przekaż rolę właściciela.",
    not_a_member: "Ta osoba nie jest już członkiem zespołu.",
    new_owner: "Wybierz innego członka zespołu jako nowego właściciela.",
    no_pending_transfer: "Żadne przekazanie roli właściciela nie oczekuje. Mogło wygasnąć lub zostać anulowane.",
    organization_suspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej zespołu.",
  },
  teamRateLimited: "W ciągu ostatniej godziny wysłano wiele zaproszeń. Spróbuj ponownie później.",
  alreadyMember: "Ta osoba jest już członkiem zespołu.",
  emailUnconfirmed: "Najpierw potwierdź swój adres e-mail, a potem ponownie otwórz link z zaproszeniem.",
  alreadyInTeam: "Już jesteś członkiem tego zespołu.",
  invitationInvalid: "To zaproszenie nie jest ważne dla twojego konta. Mogło wygasnąć, zostać zastąpione lub wysłane na inny adres e-mail.",
} satisfies Translation<typeof en>;
