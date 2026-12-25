import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-answer";

export default {
  notApproved: "Žádost nebyla schválena",
  approved: "Žádost schválena",
  canNowRead: (recipient: string) => `${recipient} teď vidí váš profil.`,
  employerCanNowRead: "Zaměstnavatel teď vidí váš profil.",
  whatShared: "Co se bude sdílet",
  sharedProfile: "Váš profil: jméno, země, profese, praxe, dovednosti, jazyky, dostupnost a pracovní povolení",
  sharedDocuments: "Pouze dokumenty, které vyberete níže",
  notShared: "Vaše e-mailová adresa a ostatní dokumenty se nesdílejí.",
  documentsLegend: "Dokumenty ke sdílení (nepovinné)",
  noDocuments: "Zatím nemáte žádné dokumenty. Přesto můžete schválit, nebo <link>nejprve přidat dokumenty</link>.",
  consent: (recipient: string) =>
    `Souhlasím se sdílením svého profilu a vybraných dokumentů se společností ${recipient} pro toto předložení, jak popisuje <link>oznámení o sdílení</link>`,
  consentEmployer:
    "Souhlasím se sdílením svého profilu a vybraných dokumentů se zaměstnavatelem pro toto předložení, jak popisuje <link>oznámení o sdílení</link>",
  approving: "Schvaluje se",
  approveAndShare: "Schválit a sdílet",
  cancel: "Zrušit",
  notDeclined: "Žádost nebyla odmítnuta",
  declineRequest: "Odmítnout žádost",
  declineTitle: "Odmítnout tuto žádost?",
  askedToSubmit: (partner: string, title: string) => `Společnost ${partner} žádá o svolení vás předložit: ${title}.`,
  declineEffect: (partner: string) => `Se zaměstnavatelem se nic nesdílí. Společnost ${partner} uvidí, že jste žádost odmítli.`,
  declined: "Žádost odmítnuta",
  declining: "Odmítá se",
  decline: "Odmítnout",
  notWithdrawn: "Předložení nebylo staženo",
  withdrawSubmission: "Stáhnout předložení",
  withdrawTitle: "Stáhnout toto předložení?",
  yourSubmission: (title: string) => `Vaše předložení: ${title}.`,
  withdrawEffect: "Zaměstnavatel okamžitě ztratí přístup k vašemu profilu a dokumentům. Tuto akci nelze vrátit zpět.",
  withdrawn: "Předložení staženo",
  withdrawing: "Stahuje se",
  withdraw: "Stáhnout",
} satisfies Translation<typeof en>;
