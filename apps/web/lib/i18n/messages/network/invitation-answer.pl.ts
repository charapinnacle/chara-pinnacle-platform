import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-answer";

export default {
  yourAnswer: "Twoja odpowiedź",
  seesAnswer: (employer: string) => `${employer} widzi, czy twoja firma przyjmuje, czy odrzuca zaproszenie. Odpowiedzi nie można zmienić.`,
  accept: "Przyjmij",
  decline: "Odrzuć",
  acceptTitle: "Przyjąć to zaproszenie?",
  declineTitle: "Odrzucić to zaproszenie?",
  notAccepted: "Zaproszenie nie zostało przyjęte",
  acceptFinal: (employer: string) =>
    `To decyzja ostateczna: ${employer} zobaczy, że twoja firma przyjęła zaproszenie, i nie będzie można go już odrzucić. Następnie napiszesz odpowiedź na zapotrzebowanie.`,
  cancel: "Anuluj",
  accepting: "Przyjmowanie",
  acceptInvitation: "Przyjmij zaproszenie",
  accepted: "Przyjęto zaproszenie",
  notDeclined: "Zaproszenie nie zostało odrzucone",
  declined: "Odrzucono zaproszenie",
  declineFinal: "To decyzja ostateczna: twoja firma nie będzie mogła już odpowiedzieć na to zapotrzebowanie w ramach zaproszenia.",
  reasonLabel: "Powód (opcjonalnie)",
  reasonDescription: (employer: string, count: string) => `${employer} zobaczy powód. ${count}.`,
  declineInvitation: "Odrzuć zaproszenie",
  errors: {
    atMost: (max: number) => `Wpisz maksymalnie ${max} znaków.`,
    specialCharacters: "Usuń znaki specjalne z powodu.",
  },
} satisfies Translation<typeof en>;
