import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-forms";

export default {
  cancel: "Atšaukti",
  answer: {
    accept: "Priimti",
    acceptLabel: (organization: string) => `Priimti įmonės ${organization} kontakto užklausą`,
    decline: "Atmesti",
    declineLabel: (organization: string) => `Atmesti įmonės ${organization} kontakto užklausą`,
    declineTitle: (organization: string) => `Atmesti įmonės ${organization} užklausą?`,
    declineBody: (organization: string) =>
      `Įmonė ${organization} matys, kad atmetėte užklausą be priežasties, ir negalės su jumis susisiekti 90 dienų. Jokia informacija apie jus nebus perduota.`,
    declineRequest: "Atmesti užklausą",
    notAccepted: "Užklausa nepriimta",
    notDeclined: "Užklausa neatmesta",
    accepted: (organization: string) => `Priėmėte įmonės ${organization} užklausą`,
    declined: "Užklausa atmesta",
  },
  send: {
    button: "Siųsti kontakto užklausą",
    buttonLabel: (card: string) => `Siųsti kontakto užklausą: ${card}`,
    title: "Kontakto užklausos siuntimas",
    failure: "Kontakto užklausa neišsiųsta",
    sentTitle: "Kontakto užklausa išsiųsta",
    sentFull: "Darbuotojas nuspręs, ar ją priimti.",
    sentCard: "Darbuotojas nuspręs, ar pasidalyti su jumis savo vardu ir pavarde.",
    introFull: "Darbuotojas matys jūsų organizacijos pavadinimą ir jūsų žinutę. Jei jis priims užklausą, prasidės pokalbis su juo.",
    introCard:
      "Darbuotojas matys jūsų organizacijos pavadinimą ir jūsų žinutę. Jo vardas ir pavardė jums bus atskleisti tik jam priėmus užklausą, o dokumentai – tik jei jis vėliau pateiks paraišką ar jais pasidalys.",
    message: "Žinutė darbuotojui",
    vacancy: "Pakviesti teikti paraišką į darbo skelbimą (neprivaloma)",
    noVacancy: "Be darbo skelbimo",
    submit: "Siųsti užklausą",
  },
  withdraw: {
    button: "Atsiimti užklausą",
    buttonLabel: (card: string) => `Atsiimti kontakto užklausą: ${card}`,
    title: "Atsiimti kontakto užklausą?",
    failure: "Užklausa neatsiimta",
    withdrawn: "Kontakto užklausa atsiimta",
  },
  validation: {
    messageRequired: "Parašykite trumpą žinutę darbuotojui.",
    messageTooLong: (max: number) => `Žinutėje gali būti ne daugiau kaip ${formatCount(max, "lt")} simb.`,
    noControlCharacters: "Pašalinkite specialiuosius simbolius.",
  },
  loadErrors: {
    worker: "Jūsų kontakto užklausų nepavyko įkelti",
    organization: "Kontakto užklausų nepavyko įkelti",
  },
} satisfies Translation<typeof en>;
