import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-forms";

export default {
  cancel: "Zrušit",
  answer: {
    accept: "Přijmout",
    acceptLabel: (organization: string) => `Přijmout žádost o kontakt od společnosti ${organization}`,
    decline: "Odmítnout",
    declineLabel: (organization: string) => `Odmítnout žádost o kontakt od společnosti ${organization}`,
    declineTitle: (organization: string) => `Odmítnout žádost od společnosti ${organization}?`,
    declineBody: (organization: string) =>
      `Společnost ${organization} uvidí, že jste žádost odmítli, bez uvedení důvodu, a 90 dní vás nebude moci znovu kontaktovat. Nic o vás nebude sdíleno.`,
    declineRequest: "Odmítnout žádost",
    notAccepted: "Žádost nebyla přijata",
    notDeclined: "Žádost nebyla odmítnuta",
    accepted: (organization: string) => `Přijali jste žádost od společnosti ${organization}`,
    declined: "Žádost odmítnuta",
  },
  send: {
    button: "Poslat žádost o kontakt",
    buttonLabel: (card: string) => `Poslat žádost o kontakt: ${card}`,
    title: "Žádost o kontakt",
    failure: "Žádost o kontakt nebyla odeslána",
    sentTitle: "Žádost o kontakt odeslána",
    sentFull: "Pracovník rozhodne, zda ji přijme.",
    sentCard: "Pracovník rozhodne, zda vám sdělí své jméno.",
    introFull: "Pracovník uvidí název vaší organizace a vaši zprávu. Pokud žádost přijme, otevře se s ním konverzace.",
    introCard:
      "Pracovník uvidí název vaší organizace a vaši zprávu. Jeho jméno vám bude sděleno, jen pokud žádost přijme, a dokumenty, jen pokud později podá žádost nebo je nasdílí.",
    message: "Zpráva pracovníkovi",
    vacancy: "Pozvat k podání žádosti na nabídku práce (nepovinné)",
    noVacancy: "Bez nabídky práce",
    submit: "Odeslat žádost",
  },
  withdraw: {
    button: "Stáhnout žádost",
    buttonLabel: (card: string) => `Stáhnout žádost o kontakt: ${card}`,
    title: "Stáhnout žádost o kontakt?",
    failure: "Žádost nebyla stažena",
    withdrawn: "Žádost o kontakt stažena",
  },
  validation: {
    messageRequired: "Napište pracovníkovi krátkou zprávu.",
    messageTooLong: (max: number) =>
      `Zpráva může mít nejvýše ${formatCount(max, "cs")} ${plural("cs", max, { one: "znak", few: "znaky", many: "znaku", other: "znaků" })}.`,
    noControlCharacters: "Odstraňte speciální znaky.",
  },
  loadErrors: {
    worker: "Vaše žádosti o kontakt se nepodařilo načíst",
    organization: "Žádosti o kontakt se nepodařilo načíst",
  },
} satisfies Translation<typeof en>;
