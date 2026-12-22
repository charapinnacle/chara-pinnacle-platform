import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-members";

export default {
  title: "Team",
  teamMember: "Teammitglied",
  aTeamMember: "ein Teammitglied",
  notRequired: "Nicht erforderlich",
  enrolled: "Eingerichtet",
  notEnrolled: "Nicht eingerichtet",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `${from} bittet Sie, Inhaber von ${organization} zu werden. Wenn Sie bestätigen, werden Sie Inhaber und diese Person wird Administrator. Die Anfrage läuft am ${date} ab.`,
  waitingFor: (name: string, date: string) =>
    `Warten auf die Bestätigung durch ${name}, die Inhaberschaft zu übernehmen. Die Anfrage läuft am ${date} ab.`,
  onlyMemberTitle: "Sie sind das einzige Mitglied",
  onlyMemberPartner: "Laden Sie Kollegen ein, um Ihr Personalprofil, Ihre Einträge und Lizenzen gemeinsam aktuell zu halten.",
  onlyMemberEmployer: "Laden Sie Kollegen ein, um gemeinsam an Stellenangeboten und Bewerbern zu arbeiten.",
  members: "Mitglieder",
  twoStep: "Zwei-Schritt-Verifizierung",
  showMore: "Weitere Mitglieder anzeigen",
  backToFirst: "Zurück zu den ersten Mitgliedern",
  invitations: "Einladungen",
  expired: "Abgelaufen",
  pendingExpires: (date: string) => `Ausstehend, gültig bis ${date}`,
  noLongerValid: "Nicht mehr gültig, die Person, die sie gesendet hat, ist gegangen oder hat die Rolle gewechselt",
  ownership: "Inhaberschaft",
  ownershipIntro: "Es gibt immer genau einen Inhaber. Um die Rolle abzugeben, wählen Sie ein Mitglied, das dann bestätigen muss.",
  teamInvitations: "Teameinladungen",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `<strong>${organization}</strong> lädt Sie ein, dem Team als Administrator beizutreten. Die Einladung ist bis ${date} gültig.`,
    member: (organization: string, date: string) =>
      `<strong>${organization}</strong> lädt Sie ein, dem Team als Mitglied beizutreten. Die Einladung ist bis ${date} gültig.`,
  },
} satisfies Translation<typeof en>;
