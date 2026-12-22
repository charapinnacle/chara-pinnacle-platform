import { type Translation } from "@/lib/i18n/messages";
import { invitationStatusMessages } from "@/lib/i18n/messages/network/invitation-status";
import type { en } from "./invitation-refusals";

export default {
  releaseOff: "Šiuo metu kvietimų keisti negalima.",
  suspended: "Ši organizacija sustabdyta, todėl jos kvietimų keisti negalima.",
  notAllowed: "Jums neleidžiama keisti šios įmonės kvietimų.",
  notFound: "Šio kvietimo arba poreikio rasti nepavyko. Iš naujo įkelkite puslapį.",
  notOpen: "Partnerius galima kviesti tik į atvirą poreikį. Iš naujo įkelkite puslapį.",
  unavailable: "Vieno iš pasirinktų partnerių nebegalima pakviesti, todėl niekas nebuvo pakviestas. Iš naujo įkelkite puslapį ir pasirinkite dar kartą.",
  tooMany: "Pasirinkite nuo 1 iki 25 skirtingų partnerių.",
  dailyCap: "Jūsų įmonė per 24 valandas išsiuntė didžiausią leidžiamą partnerių kvietimų skaičių, todėl niekas nebuvo pakviestas. Bandykite dar kartą rytoj.",
  tooManyChanges: "Šiandien atlikta per daug pakeitimų. Bandykite dar kartą rytoj.",
  reason: "Parašykite ne daugiau kaip 500 simbolių be specialiųjų simbolių.",
  limitReached: "Pasiektas jūsų plano kvietimų į šį poreikį limitas.",
  cannotWithdraw: (status: string) => `Šio kvietimo nebegalima atsiimti. Būsena: ${status}. Iš naujo įkelkite puslapį.`,
  cannotAnswer: (status: string) => `Į šį kvietimą nebegalima atsakyti. Būsena: ${status}. Iš naujo įkelkite puslapį.`,
  statusInSentence: { employer: invitationStatusMessages("lt").employer, partner: invitationStatusMessages("lt").partner },
} satisfies Translation<typeof en>;
