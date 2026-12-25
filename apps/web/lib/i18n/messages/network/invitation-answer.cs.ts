import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-answer";

export default {
  yourAnswer: "Vaše odpověď",
  seesAnswer: (employer: string) => `${employer} vidí, zda vaše společnost pozvánku přijme, nebo odmítne. Odpověď nelze změnit.`,
  accept: "Přijmout",
  decline: "Odmítnout",
  acceptTitle: "Přijmout tuto pozvánku?",
  declineTitle: "Odmítnout tuto pozvánku?",
  notAccepted: "Pozvánka nebyla přijata",
  acceptFinal: (employer: string) =>
    `Toto rozhodnutí je konečné: ${employer} uvidí, že vaše společnost pozvánku přijala, a pozvánku už nebude možné odmítnout. Poté napíšete svou nabídku k požadavku.`,
  cancel: "Zrušit",
  accepting: "Přijímání",
  acceptInvitation: "Přijmout pozvánku",
  accepted: "Pozvánku jste přijali",
  notDeclined: "Pozvánka nebyla odmítnuta",
  declined: "Pozvánku jste odmítli",
  declineFinal: "Toto rozhodnutí je konečné: vaše společnost už nebude moci na tento požadavek prostřednictvím pozvánky podat nabídku.",
  reasonLabel: "Důvod (nepovinné)",
  reasonDescription: (employer: string, count: string) => `${employer} si důvod přečte. ${count}.`,
  declineInvitation: "Odmítnout pozvánku",
  errors: {
    atMost: (max: number) => `Napište nejvýše ${max} znaků.`,
    specialCharacters: "Odstraňte z důvodu speciální znaky.",
  },
} satisfies Translation<typeof en>;
