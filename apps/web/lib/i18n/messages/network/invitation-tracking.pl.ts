import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./invitation-tracking";

export default {
  title: "Zaproszenia",
  requirementsCrumb: "Zapotrzebowania kadrowe",
  intro: (title: string) =>
    `Agencje rekrutacyjne i agencje pracy tymczasowej zaproszone do zapotrzebowania „${title}”, od najnowszych. Każdy zaproszony partner widzi zapotrzebowanie i nazwę twojej firmy oraz przyjmuje lub odrzuca zaproszenie.`,
  introNotOpen: "Partnerów można zapraszać, dopóki zapotrzebowanie jest otwarte.",
  noneInvited: "Nie zaproszono jeszcze żadnych partnerów",
  noneInvitedDescription: "Zapraszaj agencje rekrutacyjne i agencje pracy tymczasowej z katalogu, profilu partnera lub z sugestii dla tego zapotrzebowania.",
  findPartners: "Znajdź partnerów",
  suggestedPartners: "Sugerowani partnerzy",
  invitedPartners: "Zaproszeni partnerzy",
  dates: {
    invited: (date: string) => `Zaproszono: <time>${date}</time>`,
    seen: (date: string) => `Wyświetlono: <time>${date}</time>`,
    answered: (date: string) => `Odpowiedziano: <time>${date}</time>`,
    responded: (date: string) => `Odpowiedź wysłana: <time>${date}</time>`,
    withdrawn: (date: string) => `Wycofano: <time>${date}</time>`,
    expired: (date: string) => `Wygasło: <time>${date}</time>`,
  },
  seeResponse: "Zobacz odpowiedź",
  seeResponseOf: (name: string) => `Zobacz odpowiedź partnera ${name}`,
  reason: (reason: string) => `Powód: ${reason}`,
  noReason: "Nie podano powodu.",
  sources: {
    suggestions: "Zaproszono z sugestii",
    directory: "Zaproszono z katalogu",
    profile: "Zaproszono z profilu partnera",
    saved: "Zaproszono z zapisanych partnerów",
  },
  sourceWithCriteria: (source: string, criteria: string) => `${source}. Kryteria spełnione w chwili zaproszenia: ${criteria}.`,
  criteriaSeparator: "; ",
  criteria: {
    industry: "działa w twojej branży",
    recruitment_type: "oferuje potrzebny ci rodzaj rekrutacji",
    capacity: "aktualnie zgłoszona liczba pracowników pokrywa twoje zapotrzebowanie dla każdego zawodu",
    available_before_start: "do daty rozpoczęcia dostępna jest wystarczająca liczba pracowników dla każdego zawodu",
  },
  follow: "Śledź każdego zaproszonego partnera: czy zobaczył, przyjął lub odrzucił zaproszenie.",
  seeInvitations: "Zobacz zaproszenia",
  usedOnPlan: (used: number, limit: number, plan: string) =>
    `Wykorzystane zaproszenia w twoim planie ${plan}: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}.`,
  usedOnYourPlan: (used: number, limit: number) => `Wykorzystane zaproszenia w twoim planie: ${formatCount(used, "pl")} z ${formatCount(limit, "pl")}.`,
  makeRoom: "Wycofanie zaproszenia, na które nie ma jeszcze odpowiedzi, zwalnia miejsce.",
} satisfies Translation<typeof en>;
