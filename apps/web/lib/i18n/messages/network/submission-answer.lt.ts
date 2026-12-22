import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-answer";

export default {
  notApproved: "Prašymas nepatvirtintas",
  approved: "Prašymas patvirtintas",
  canNowRead: (recipient: string) => `${recipient} dabar gali matyti jūsų profilį.`,
  employerCanNowRead: "Dabar darbdavys gali matyti jūsų profilį.",
  whatShared: "Kas bus bendrinama",
  sharedProfile: "Jūsų profilis: vardas ir pavardė, šalis, profesija, patirtis, įgūdžiai, kalbos, pasiekiamumas ir leidimai dirbti",
  sharedDocuments: "Tik toliau pasirinkti dokumentai",
  notShared: "Jūsų el. pašto adresas ir kiti dokumentai nebendrinami.",
  documentsLegend: "Bendrinami dokumentai (neprivaloma)",
  noDocuments: "Dar neturite dokumentų. Vis tiek galite patvirtinti arba <link>pirmiausia pridėti dokumentų</link>.",
  consent: (recipient: string) =>
    `Sutinku šiam kandidatūros pateikimui bendrinti savo profilį ir pasirinktus dokumentus su ${recipient}, kaip aprašyta <link>pranešime apie bendrinimą</link>`,
  consentEmployer:
    "Sutinku šiam kandidatūros pateikimui bendrinti savo profilį ir pasirinktus dokumentus su darbdaviu, kaip aprašyta <link>pranešime apie bendrinimą</link>",
  approving: "Tvirtinama",
  approveAndShare: "Patvirtinti ir bendrinti",
  cancel: "Atšaukti",
  notDeclined: "Prašymas neatmestas",
  declineRequest: "Atmesti prašymą",
  declineTitle: "Atmesti šį prašymą?",
  askedToSubmit: (partner: string, title: string) => `${partner} paprašė leidimo pateikti jūsų kandidatūrą: ${title}.`,
  declineEffect: (partner: string) => `Su darbdaviu niekas nebendrinama. ${partner} matys, kad atmetėte prašymą.`,
  declined: "Prašymas atmestas",
  declining: "Atmetama",
  decline: "Atmesti",
  notWithdrawn: "Kandidatūra neatsiimta",
  withdrawSubmission: "Atsiimti kandidatūrą",
  withdrawTitle: "Atsiimti šią kandidatūrą?",
  yourSubmission: (title: string) => `Jūsų kandidatūra: ${title}.`,
  withdrawEffect: "Darbdavys iš karto praras prieigą prie jūsų profilio ir dokumentų. To atšaukti negalima.",
  withdrawn: "Kandidatūra atsiimta",
  withdrawing: "Atsiimama",
  withdraw: "Atsiimti",
} satisfies Translation<typeof en>;
