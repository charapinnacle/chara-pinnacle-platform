import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-invite";

export default {
  usageUsed: (used: number, limit: number) => `Využité pozvánky: ${formatCount(used, "cs")} z ${formatCount(limit, "cs")}`,
  usageSent: (used: number) => `Odeslané pozvánky: ${formatCount(used, "cs")}`,
  selected: (count: number) => `Vybráno: ${formatCount(count, "cs")}`,
  sentTo: (count: number, names: string) =>
    `${plural("cs", count, { one: "Pozvánka odeslána", few: "Pozvánky odeslány", many: "Pozvánky odeslány", other: "Pozvánky odeslány" })}: ${names}.`,
  alreadyInvited: (name: string, status: string) => `${name} už má pozvánku k tomuto požadavku: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) =>
    `Pozvánka pro partnera ${partner} k požadavku „${requirement}“ byla odeslána (zaměstnavatel: ${employer}).`,
  sentBy: (partner: string, employer: string) => `Pozvánka pro partnera ${partner} byla odeslána (zaměstnavatel: ${employer}).`,
  aPartner: "Partner",
  nobodyInvited: "Nikdo nebyl pozván",
  inviteSelected: (count: number) => `Pozvat vybrané (${formatCount(count, "cs")})`,
  makeRoom: "Nikdo nebyl pozván. Vyberte méně partnerů, nebo uvolněte místo stažením pozvánky, na kterou ještě nepřišla nabídka.",
  invitePartner: (name: string) => `Pozvat: ${name}`,
  invite: "Pozvat",
  inviteToRequirement: (name: string) => `Pozvat partnera ${name} k požadavku`,
  invitedTo: "Požadavky, ke kterým je tento partner pozván",
  alreadyEach: (name: string) => `${name} už má pozvánku ke každému z vašich otevřených požadavků.`,
  close: "Zavřít",
  notInvited: "Partner nebyl pozván",
  alreadyHas: (name: string) => `${name} už má pozvánku k tomuto požadavku`,
  statusLine: (status: string) => `Stav: ${status}.`,
  invitationSentTo: (name: string) => `Pozvánka odeslána: ${name}`,
  wasNotInvited: (name: string) => `Partner ${name} nebyl pozván.`,
  seesRequirement: (name: string) => `${name} uvidí požadavek a název zvoucího zaměstnavatele a může pozvánku přijmout nebo odmítnout.`,
  openRequirementsOf: (employer: string) => `Otevřené požadavky: ${employer}`,
  cancel: "Zrušit",
  sendInvitation: "Odeslat pozvánku",
  errors: {
    chooseRequirement: "Vyberte požadavek.",
    selectAtLeastOne: "Vyberte alespoň jednoho partnera, kterého chcete pozvat.",
    selectAtMost: (max: number) => `Vyberte najednou nejvýše ${max} partnerů.`,
  },
} satisfies Translation<typeof en>;
