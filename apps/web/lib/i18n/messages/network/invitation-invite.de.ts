import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-invite";

export default {
  usageUsed: (used: number, limit: number) =>
    `${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Einladung", other: "Einladungen" })} genutzt`,
  usageSent: (used: number) => `${formatCount(used, "de")} ${plural("de", used, { one: "Einladung", other: "Einladungen" })} gesendet`,
  selected: (count: number) => `${formatCount(count, "de")} ausgewählt`,
  sentTo: (count: number, names: string) => `${plural("de", count, { one: "Einladung", other: "Einladungen" })} an ${names} gesendet.`,
  alreadyInvited: (name: string, status: string) => `${name} hat bereits eine Einladung zu diesem Bedarf: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) => `Einladung an ${partner} für ${requirement} von ${employer} gesendet.`,
  sentBy: (partner: string, employer: string) => `Einladung an ${partner} von ${employer} gesendet.`,
  aPartner: "Ein Partner",
  nobodyInvited: "Niemand wurde eingeladen",
  inviteSelected: (count: number) => `Ausgewählte einladen (${formatCount(count, "de")})`,
  makeRoom: "Niemand wurde eingeladen. Wählen Sie weniger Partner aus oder ziehen Sie eine Einladung ohne Angebot zurück, um Platz zu schaffen.",
  invitePartner: (name: string) => `${name} einladen`,
  invite: "Einladen",
  inviteToRequirement: (name: string) => `${name} zu einem Bedarf einladen`,
  invitedTo: "Bedarfe, zu denen dieser Partner eingeladen ist",
  alreadyEach: (name: string) => `${name} hat bereits eine Einladung zu jedem Ihrer offenen Bedarfe.`,
  close: "Schließen",
  notInvited: "Der Partner wurde nicht eingeladen",
  alreadyHas: (name: string) => `${name} hat bereits eine Einladung zu diesem Bedarf`,
  statusLine: (status: string) => `Status: ${status}.`,
  invitationSentTo: (name: string) => `Einladung an ${name} gesendet`,
  wasNotInvited: (name: string) => `${name} wurde nicht eingeladen.`,
  seesRequirement: (name: string) => `${name} sieht den Bedarf und den Namen des einladenden Arbeitgebers und kann annehmen oder ablehnen.`,
  openRequirementsOf: (employer: string) => `Offene Bedarfe von ${employer}`,
  cancel: "Abbrechen",
  sendInvitation: "Einladung senden",
  errors: {
    chooseRequirement: "Wählen Sie einen Bedarf.",
    selectAtLeastOne: "Wählen Sie mindestens einen Partner zum Einladen aus.",
    selectAtMost: (max: number) => `Wählen Sie höchstens ${max} Partner auf einmal aus.`,
  },
} satisfies Translation<typeof en>;
