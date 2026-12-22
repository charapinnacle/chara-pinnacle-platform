import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-members";

export default {
  title: "Komanda",
  teamMember: "Komandos narys",
  aTeamMember: "komandos narys",
  notRequired: "Nebūtina",
  enrolled: "Įjungta",
  notEnrolled: "Neįjungta",
  askedToBecomeOwner: (from: string, organization: string, date: string) =>
    `${from} prašo jūsų tapti organizacijos „${organization}“ savininku. Jei patvirtinsite, tapsite savininku, o šis asmuo – administratoriumi. Prašymas galioja iki ${date}.`,
  waitingFor: (name: string, date: string) =>
    `Laukiama, kol ${name} patvirtins, kad tampa savininku. Prašymas galioja iki ${date}.`,
  onlyMemberTitle: "Esate vienintelis narys",
  onlyMemberPartner: "Pakvieskite kolegas, kad kartu su jumis atnaujintų darbuotojų profilį, skelbimus ir licencijas.",
  onlyMemberEmployer: "Pakvieskite kolegas kartu su jumis tvarkyti laisvas darbo vietas ir kandidatus.",
  members: "Nariai",
  twoStep: "Dviejų veiksmų patvirtinimas",
  showMore: "Rodyti daugiau narių",
  backToFirst: "Grįžti į pirmuosius narius",
  invitations: "Kvietimai",
  expired: "Nebegalioja",
  pendingExpires: (date: string) => `Laukia atsakymo, galioja iki ${date}`,
  noLongerValid: "Nebegalioja: jį išsiuntęs asmuo išėjo arba pakeitė vaidmenį",
  ownership: "Savininko teisės",
  ownershipIntro: "Savininkas visada yra tik vienas. Norėdami perduoti šį vaidmenį, pasirinkite narį, kuris turės tai patvirtinti.",
  teamInvitations: "Kvietimai į komandas",
  invitedAs: {
    admin: (organization: string, date: string) =>
      `Organizacija <strong>${organization}</strong> kviečia jus prisijungti prie savo komandos administratoriaus vaidmeniu. Kvietimas galioja iki ${date}.`,
    member: (organization: string, date: string) =>
      `Organizacija <strong>${organization}</strong> kviečia jus prisijungti prie savo komandos nario vaidmeniu. Kvietimas galioja iki ${date}.`,
  },
} satisfies Translation<typeof en>;
