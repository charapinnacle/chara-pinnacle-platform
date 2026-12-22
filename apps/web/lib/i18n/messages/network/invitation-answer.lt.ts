import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-answer";

export default {
  yourAnswer: "Jūsų atsakymas",
  seesAnswer: (employer: string) => `${employer} mato, ar jūsų įmonė priima kvietimą, ar jį atmeta. Atsakymo pakeisti negalima.`,
  accept: "Priimti",
  decline: "Atmesti",
  acceptTitle: "Priimti šį kvietimą?",
  declineTitle: "Atmesti šį kvietimą?",
  notAccepted: "Kvietimas nebuvo priimtas",
  acceptFinal: (employer: string) =>
    `Tai galutinis sprendimas: ${employer} matys, kad jūsų įmonė priėmė kvietimą, ir jo nebebus galima atmesti. Tada parašysite savo atsakymą į poreikį.`,
  cancel: "Atšaukti",
  accepting: "Priimama",
  acceptInvitation: "Priimti kvietimą",
  accepted: "Priėmėte kvietimą",
  notDeclined: "Kvietimas nebuvo atmestas",
  declined: "Atmetėte kvietimą",
  declineFinal: "Tai galutinis sprendimas: jūsų įmonė nebegalės atsakyti į šį poreikį pagal šį kvietimą.",
  reasonLabel: "Priežastis (neprivaloma)",
  reasonDescription: (employer: string, count: string) => `${employer} matys priežastį. ${count}.`,
  declineInvitation: "Atmesti kvietimą",
  errors: {
    atMost: (max: number) => `Parašykite ne daugiau kaip ${max} simbolių.`,
    specialCharacters: "Pašalinkite iš priežasties specialiuosius simbolius.",
  },
} satisfies Translation<typeof en>;
