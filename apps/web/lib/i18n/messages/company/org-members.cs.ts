import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-members";

export default {
  title: "Tým",
  teamMember: "Člen týmu",
  aTeamMember: "člen týmu",
  notRequired: "Nevyžaduje se",
  enrolled: "Zapnuto",
  notEnrolled: "Nezapnuto",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `${from} vás žádá, abyste se stali vlastníkem organizace „${organization}“. Pokud to potvrdíte, stanete se vlastníkem a tato osoba správcem. Žádost platí do ${date}.`,
  waitingFor: (name: string, date: string) =>
    `Čeká se na potvrzení převzetí vlastnictví: ${name}. Žádost platí do ${date}.`,
  onlyMemberTitle: "Jste jediný člen",
  onlyMemberPartner: "Pozvěte kolegy, aby s vámi udržovali aktuální profil pracovníků, nabídky a licence.",
  onlyMemberEmployer: "Pozvěte kolegy, aby s vámi pracovali na pracovních nabídkách a uchazečích.",
  members: "Členové",
  twoStep: "Dvoufázové ověření",
  showMore: "Zobrazit další členy",
  backToFirst: "Zpět na první členy",
  invitations: "Pozvánky",
  expired: "Vypršela",
  pendingExpires: (date: string) => `Čeká na přijetí, platí do ${date}`,
  noLongerValid: "Již neplatí: odesílatel odešel nebo změnil roli",
  ownership: "Vlastnictví",
  ownershipIntro: "Vlastník je vždy právě jeden. Chcete-li roli předat, vyberte člena, který ji pak musí potvrdit.",
  teamInvitations: "Pozvánky do týmů",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `Organizace <strong>${organization}</strong> vás zve do svého týmu v roli správce. Pozvánka platí do ${date}.`,
    member: (organization: string, date: string) =>
      `Organizace <strong>${organization}</strong> vás zve do svého týmu v roli člena. Pozvánka platí do ${date}.`,
  },
} satisfies Translation<typeof en>;
