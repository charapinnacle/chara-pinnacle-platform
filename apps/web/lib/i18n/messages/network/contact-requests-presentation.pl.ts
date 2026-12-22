import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-presentation";

export default {
  sentStatus: { pending: "Czeka na pracownika", accepted: "Zaakceptowano", declined: "Odrzucono", expired: "Brak odpowiedzi", withdrawn: "Wycofano" },
  receivedStatus: { pending: "Czeka na twoją odpowiedź", accepted: "Zaakceptowano", declined: "Odrzucono", expired: "Wygasła", withdrawn: "Wycofana przez firmę" },
  receivedNextSteps: {
    pending: "Zaakceptuj, aby udostępnić tej firmie swoje imię i nazwisko i rozpocząć rozmowę, albo odrzuć.",
    accepted: "Udostępniono tej firmie twoje imię i nazwisko. Kontynuuj w rozmowie.",
    declined: "Odrzucono. Ta firma nie może się z tobą ponownie skontaktować przez 90 dni.",
    expired: "Nie odpowiedziano w ciągu 30 dni, więc prośba została zamknięta. Nic nie udostępniono.",
    withdrawn: "Firma wycofała tę prośbę. Nic nie udostępniono.",
  },
  sentNextSteps: {
    pending: "Pracownik decyduje, czy udostępnić ci swoje imię i nazwisko. Możesz wycofać prośbę, dopóki czeka.",
    accepted: "Pracownik udostępnił ci swoje imię i nazwisko. Kontynuuj w rozmowie.",
    declined: (again: string) => `Pracownik odrzucił prośbę. ${again}`,
    expired: (days: number, again: string) =>
      `Pracownik nie odpowiedział w ciągu ${formatCount(days, "pl")} ${plural("pl", days, { one: "dnia", few: "dni", many: "dni", other: "dnia" })}. ${again}`,
    withdrawn: (again: string) => `Wycofano tę prośbę. ${again}`,
  },
  askAgainFrom: (date: string) => `Twoja organizacja może wysłać temu pracownikowi nową prośbę od ${date}.`,
  askAgainNow: "Nową prośbę możesz wysłać z wyszukiwarki pracowników.",
  withdrawConfirm: (again: string) => `Pracownik nie będzie mógł już na nią odpowiedzieć. Tego nie można cofnąć. ${again}`,
  refusals: {
    declinedRecently: "Ten pracownik odrzucił prośbę twojej organizacji w ciągu ostatnich 90 dni.",
    alreadyAccepted: "Ten pracownik już zaakceptował prośbę twojej organizacji. Kontynuuj w sekcji „Wiadomości”.",
    sentRecently: "Twoja organizacja wysłała już temu pracownikowi prośbę w ciągu ostatnich 30 dni.",
    perDay: "Twoja organizacja wykorzystała dzisiejszy limit próśb o kontakt. Spróbuj ponownie jutro.",
    tooManyChanges: "Zbyt wiele zmian w krótkim czasie. Spróbuj ponownie później.",
    directHiringBlocked: "Bezpośrednie zatrudnienie z kraju tego pracownika w kraju docelowym jest niedozwolone, więc nie można wysłać prośby.",
    licensedPartnerRequired:
      "Zatrudnienie z kraju tego pracownika w kraju docelowym wymaga licencjonowanego partnera rekrutacyjnego, więc twoja organizacja nie może skontaktować się z pracownikiem bezpośrednio.",
    notVisible: "Ten pracownik nie jest już widoczny w wyszukiwarce pracowników.",
    jobNotOpen: "Oferta pracy nie jest już otwarta. Wybierz inną lub wyślij prośbę bez oferty.",
    notInPlan: "Wyszukiwarka pracowników jest częścią płatnych planów.",
    findWorkersOff: "Wyszukiwarka pracowników jest obecnie niedostępna.",
    noLongerWaitingForYou: "Ta prośba nie czeka już na twoją odpowiedź.",
    notAvailable: "Ta prośba jest niedostępna.",
    noLongerWaitingForWorker: "Ta prośba nie czeka już na pracownika.",
  },
} satisfies Translation<typeof en>;
