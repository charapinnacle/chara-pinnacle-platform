import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-invite";

export default {
  usageUsed: (used: number, limit: number) => `Wykorzystane zaproszenia: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}`,
  usageSent: (used: number) => `Wysłane zaproszenia: ${formatCount(used, "pl")}`,
  selected: (count: number) => `Zaznaczono: ${formatCount(count, "pl")}`,
  sentTo: (count: number, names: string) =>
    `${plural("pl", count, { one: "Wysłano zaproszenie", few: "Wysłano zaproszenia", many: "Wysłano zaproszenia", other: "Wysłano zaproszenia" })}: ${names}.`,
  alreadyInvited: (name: string, status: string) => `${name} ma już zaproszenie do tego zapotrzebowania: ${status}.`,
  sentFor: (partner: string, employer: string, requirement: string) =>
    `Wysłano zaproszenie do partnera ${partner} w sprawie zapotrzebowania „${requirement}” (pracodawca: ${employer}).`,
  sentBy: (partner: string, employer: string) => `Wysłano zaproszenie do partnera ${partner} (pracodawca: ${employer}).`,
  aPartner: "Partner",
  nobodyInvited: "Nikogo nie zaproszono",
  inviteSelected: (count: number) => `Zaproś zaznaczonych (${formatCount(count, "pl")})`,
  makeRoom: "Nikogo nie zaproszono. Zaznacz mniej partnerów albo wycofaj zaproszenie, na które nie ma jeszcze odpowiedzi, aby zwolnić miejsce.",
  invitePartner: (name: string) => `Zaproś: ${name}`,
  invite: "Zaproś",
  inviteToRequirement: (name: string) => `Zaproś partnera ${name} do zapotrzebowania`,
  invitedTo: "Zapotrzebowania, do których zaproszono tego partnera",
  alreadyEach: (name: string) => `${name} ma już zaproszenie do każdego z twoich otwartych zapotrzebowań.`,
  close: "Zamknij",
  notInvited: "Partner nie został zaproszony",
  alreadyHas: (name: string) => `${name} ma już zaproszenie do tego zapotrzebowania`,
  statusLine: (status: string) => `Status: ${status}.`,
  invitationSentTo: (name: string) => `Wysłano zaproszenie: ${name}`,
  wasNotInvited: (name: string) => `Partner ${name} nie został zaproszony.`,
  seesRequirement: (name: string) => `${name} widzi zapotrzebowanie i nazwę zapraszającego pracodawcy oraz może przyjąć lub odrzucić zaproszenie.`,
  openRequirementsOf: (employer: string) => `Otwarte zapotrzebowania: ${employer}`,
  cancel: "Anuluj",
  sendInvitation: "Wyślij zaproszenie",
  errors: {
    chooseRequirement: "Wybierz zapotrzebowanie.",
    selectAtLeastOne: "Zaznacz co najmniej jednego partnera do zaproszenia.",
    selectAtMost: (max: number) => `Zaznacz maksymalnie ${max} partnerów naraz.`,
  },
} satisfies Translation<typeof en>;
