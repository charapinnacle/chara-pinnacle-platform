import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-invite";

export default {
  usageUsed: (used: number, limit: number) => `Panaudota kvietimų: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
  usageSent: (used: number) => `Išsiųsta kvietimų: ${formatCount(used, "lt")}`,
  selected: (count: number) => `Pasirinkta: ${formatCount(count, "lt")}`,
  sentTo: (count: number, names: string) =>
    `${plural("lt", count, { one: "Kvietimas išsiųstas", few: "Kvietimai išsiųsti", many: "Kvietimai išsiųsti", other: "Kvietimai išsiųsti" })}: ${names}.`,
  alreadyInvited: (name: string, status: string) => `${name} jau turi kvietimą į šį poreikį: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) =>
    `Kvietimas partneriui ${partner} į poreikį „${requirement}“ išsiųstas (darbdavys: ${employer}).`,
  sentBy: (partner: string, employer: string) => `Kvietimas partneriui ${partner} išsiųstas (darbdavys: ${employer}).`,
  aPartner: "Partneris",
  nobodyInvited: "Niekas nebuvo pakviestas",
  inviteSelected: (count: number) => `Pakviesti pasirinktus (${formatCount(count, "lt")})`,
  makeRoom: "Niekas nebuvo pakviestas. Pasirinkite mažiau partnerių arba, kad atsirastų vietos, atsiimkite kvietimą, į kurį dar negautas atsakymas.",
  invitePartner: (name: string) => `Pakviesti: ${name}`,
  invite: "Pakviesti",
  inviteToRequirement: (name: string) => `Pakviesti partnerį ${name} į poreikį`,
  invitedTo: "Poreikiai, į kuriuos šis partneris pakviestas",
  alreadyEach: (name: string) => `${name} jau turi kvietimą į kiekvieną jūsų atvirą poreikį.`,
  close: "Uždaryti",
  notInvited: "Partneris nebuvo pakviestas",
  alreadyHas: (name: string) => `${name} jau turi kvietimą į šį poreikį`,
  statusLine: (status: string) => `Būsena: ${status}.`,
  invitationSentTo: (name: string) => `Kvietimas išsiųstas: ${name}`,
  wasNotInvited: (name: string) => `Partneris ${name} nebuvo pakviestas.`,
  seesRequirement: (name: string) => `${name} mato poreikį ir kviečiančio darbdavio pavadinimą bei gali kvietimą priimti arba atmesti.`,
  openRequirementsOf: (employer: string) => `Atviri poreikiai: ${employer}`,
  cancel: "Atšaukti",
  sendInvitation: "Siųsti kvietimą",
  errors: {
    chooseRequirement: "Pasirinkite poreikį.",
    selectAtLeastOne: "Pasirinkite bent vieną partnerį, kurį norite pakviesti.",
    selectAtMost: (max: number) => `Vienu metu pasirinkite ne daugiau kaip ${max} partnerių.`,
  },
} satisfies Translation<typeof en>;
