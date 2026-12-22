import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-answer";

export default {
  notApproved: "Prośba nie została zaakceptowana",
  approved: "Prośba zaakceptowana",
  canNowRead: (recipient: string) => `${recipient} widzi teraz twój profil.`,
  employerCanNowRead: "Pracodawca widzi teraz twój profil.",
  whatShared: "Co zostanie udostępnione",
  sharedProfile: "Twój profil: imię i nazwisko, kraj, zawód, doświadczenie, umiejętności, języki, dostępność i zezwolenia na pracę",
  sharedDocuments: "Tylko dokumenty wybrane poniżej",
  notShared: "Twój adres e-mail i pozostałe dokumenty nie są udostępniane.",
  documentsLegend: "Dokumenty do udostępnienia (opcjonalnie)",
  noDocuments: "Nie masz jeszcze dokumentów. Możesz mimo to zaakceptować albo <link>najpierw dodać dokumenty</link>.",
  consent: (recipient: string) =>
    `Zgadzam się udostępnić mój profil i wybrane dokumenty firmie ${recipient} na potrzeby tego zgłoszenia, zgodnie z <link>informacją o udostępnianiu</link>`,
  consentEmployer:
    "Zgadzam się udostępnić mój profil i wybrane dokumenty pracodawcy na potrzeby tego zgłoszenia, zgodnie z <link>informacją o udostępnianiu</link>",
  approving: "Akceptowanie",
  approveAndShare: "Zaakceptuj i udostępnij",
  cancel: "Anuluj",
  notDeclined: "Prośba nie została odrzucona",
  declineRequest: "Odrzuć prośbę",
  declineTitle: "Odrzucić tę prośbę?",
  askedToSubmit: (partner: string, title: string) => `Firma ${partner} prosi o zgodę na zgłoszenie twojej kandydatury: ${title}.`,
  declineEffect: (partner: string) => `Nic nie zostanie udostępnione pracodawcy. Firma ${partner} zobaczy twoją odmowę.`,
  declined: "Prośba odrzucona",
  declining: "Odrzucanie",
  decline: "Odrzuć",
  notWithdrawn: "Zgłoszenie nie zostało wycofane",
  withdrawSubmission: "Wycofaj zgłoszenie",
  withdrawTitle: "Wycofać to zgłoszenie?",
  yourSubmission: (title: string) => `Twoje zgłoszenie: ${title}.`,
  withdrawEffect: "Pracodawca natychmiast straci dostęp do twojego profilu i dokumentów. Tej operacji nie można cofnąć.",
  withdrawn: "Zgłoszenie wycofane",
  withdrawing: "Wycofywanie",
  withdraw: "Wycofaj",
} satisfies Translation<typeof en>;
