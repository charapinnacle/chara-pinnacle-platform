import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./account-closure";

export default {
  couldNotRequest: "Smazání se nepodařilo vyžádat",
  couldNotCancel: "Smazání se nepodařilo zrušit",
  requested: (requestedOn: string, erasesOn: string) => `Smazání bylo vyžádáno ${requestedOn}. Vaše data budou vymazána ${erasesOn}.`,
  inProgress: "Lhůta pro zrušení uplynula a mazání probíhá.",
  cancelled: "Smazání zrušeno",
  cancelDeletion: "Zrušit smazání",
  deleteAccount: "Smazat účet",
  confirmTitle: "Smazat váš účet?",
  confirmBody: (days: number) =>
    `Váš profil a dokumenty budou vymazány za ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}. Vaše žádosti zůstanou zaměstnavatelům, ale bez vašeho jména. Do té doby můžete kdykoli zrušit.`,
  cancel: "Zrušit",
  requestedToast: "Smazání vyžádáno",
  requestDeletion: "Vyžádat smazání",
  coolingOffEnded: "Lhůta pro zrušení uplynula. Váš účet se maže.",
  rateLimited: "Dnes jste žádali příliš často. Zkuste to znovu zítra.",
  platformStaff: "Váš účet má roli na platformě. Nejprve požádejte správce, aby ji odebral.",
} satisfies Translation<typeof en>;
