import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-members";

export default {
  title: "Zespół",
  teamMember: "Członek zespołu",
  aTeamMember: "członek zespołu",
  notRequired: "Niewymagana",
  enrolled: "Włączona",
  notEnrolled: "Niewłączona",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `${from} prosi cię o przejęcie roli właściciela organizacji „${organization}”. Jeśli potwierdzisz, zostaniesz właścicielem, a ta osoba administratorem. Prośba wygasa ${date}.`,
  waitingFor: (name: string, date: string) =>
    `Oczekiwanie na potwierdzenie przejęcia roli właściciela: ${name}. Prośba wygasa ${date}.`,
  onlyMemberTitle: "Jesteś jedynym członkiem",
  onlyMemberPartner: "Zaproś współpracowników, aby razem z tobą aktualizowali profil kadrowy, ogłoszenia i licencje.",
  onlyMemberEmployer: "Zaproś współpracowników do wspólnej pracy nad ofertami pracy i kandydatami.",
  members: "Członkowie",
  twoStep: "Weryfikacja dwuetapowa",
  showMore: "Pokaż więcej członków",
  backToFirst: "Wróć do pierwszych członków",
  invitations: "Zaproszenia",
  expired: "Wygasło",
  pendingExpires: (date: string) => `Oczekuje, wygasa ${date}`,
  noLongerValid: "Nieważne: osoba, która je wysłała, odeszła lub zmieniła rolę",
  ownership: "Własność",
  ownershipIntro: "Właściciel jest zawsze dokładnie jeden. Aby przekazać tę rolę, wybierz członka, który musi to potwierdzić.",
  teamInvitations: "Zaproszenia do zespołów",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `Organizacja <strong>${organization}</strong> zaprasza cię do swojego zespołu w roli administratora. Zaproszenie jest ważne do ${date}.`,
    member: (organization: string, date: string) =>
      `Organizacja <strong>${organization}</strong> zaprasza cię do swojego zespołu w roli członka. Zaproszenie jest ważne do ${date}.`,
  },
} satisfies Translation<typeof en>;
