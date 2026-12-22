import { type Translation } from "@/lib/i18n/messages";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { en } from "./invitation-refusals";

export default {
  releaseOff: "Obecnie nie można zmieniać zaproszeń.",
  suspended: "Ta organizacja jest zawieszona, więc nie można zmieniać jej zaproszeń.",
  notAllowed: "Nie masz uprawnień do zmiany zaproszeń tej firmy.",
  notFound: "Nie znaleziono tego zaproszenia ani zapotrzebowania. Odśwież stronę.",
  notOpen: "Partnerów można zapraszać tylko do otwartego zapotrzebowania. Odśwież stronę.",
  unavailable: "Jednego z wybranych partnerów nie można już zaprosić, więc nikogo nie zaproszono. Odśwież stronę i wybierz ponownie.",
  tooMany: "Wybierz od 1 do 25 różnych partnerów.",
  dailyCap: "Twoja firma wysłała w ciągu 24 godzin maksymalną dozwoloną liczbę zaproszeń dla partnerów, więc nikogo nie zaproszono. Spróbuj ponownie jutro.",
  tooManyChanges: "Dzisiaj wprowadzono zbyt wiele zmian. Spróbuj ponownie jutro.",
  reason: "Wpisz maksymalnie 500 znaków, bez znaków specjalnych.",
  limitReached: "Osiągnięto limit zaproszeń do tego zapotrzebowania w twoim planie.",
  cannotWithdraw: (status: string) => `Tego zaproszenia nie można już wycofać. Status: ${status}. Odśwież stronę.`,
  cannotAnswer: (status: string) => `Na to zaproszenie nie można już odpowiedzieć. Status: ${status}. Odśwież stronę.`,
  statusInSentence: { employer: invitationStatusMessages("pl").employer, partner: invitationStatusMessages("pl").partner },
} satisfies Translation<typeof en>;
