import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-pages";

export default {
  requirements: "Zapotrzebowania kadrowe",
  requirement: "Zapotrzebowanie kadrowe",
  postRequirement: "Dodaj zapotrzebowanie kadrowe",
  editRequirement: "Edytuj zapotrzebowanie kadrowe",
  listDescription: (name: string) => `${name}. Opisz raz potrzebę dotyczącą grupy pracowników; kandydaci nie aplikują na nią.`,
  emptyTitle: "Nie ma jeszcze zapotrzebowań kadrowych",
  emptyCreate: "Dodaj zapotrzebowanie na grupę pracowników. Zostanie zapisane jako szkic i nie będzie widoczne dla partnerów.",
  emptyMember: "Zapotrzebowania kadrowe twojej firmy dodaje właściciel lub administrator.",
  created: (date: string) => `Utworzono ${date}`,
  editTitle: (title: string) => `Edytuj<sr>: ${title}</sr>`,
  showMore: "Pokaż więcej zapotrzebowań kadrowych",
  backToNewest: "Wróć do najnowszych zapotrzebowań kadrowych",
  newDescription: (name: string) => `${name}. Zapotrzebowanie zostanie zapisane jako szkic i nie będzie widoczne dla partnerów.`,
  moderationEffect: "Nie ma go na giełdzie zleceń rekrutacyjnych, a partnerzy nie mogą na nie odpowiadać ani zgłaszać do niego kandydatów",
  changeHistory: "Historia zmian",
  historyIntro:
    "Każda zapisana zmiana od publikacji, z wartościami przed i po. Zaproszeni przez ciebie partnerzy są informowani o tym, co się zmieniło.",
  historyEmpty: "Brak zmian od publikacji.",
  editDescription: (title: string) => `${title}. Zapisanie nie zmienia statusu.`,
  editDescriptionNotify: (title: string) =>
    `${title}. Zapisanie nie zmienia statusu, a zaproszeni przez ciebie partnerzy dowiedzą się, które pola się zmieniły.`,
  editCrumb: "Edytuj",
  hiddenNotice: "To zapotrzebowanie kadrowe zostało ukryte przez moderację, więc nie można go zmienić.",
  seeReasons: "Zobacz powody i sposób złożenia odwołania",
  cancelBack: "Anuluj i wróć do zapotrzebowania kadrowego",
  goBack: "Wróć do zapotrzebowania kadrowego",
  findPartners: "Znajdź partnerów dla tego zapotrzebowania",
  findPartnersCrumb: "Znajdź partnerów",
  partnersLead: (countries: string) =>
    `Partnerzy z katalogu, którzy obsługują co najmniej jeden kraj docelowy i podają co najmniej jeden zawód z tego zapotrzebowania. Kraje docelowe: ${countries}. Są uporządkowani według liczby spełnionych kryteriów, a następnie według tego, jak niedawno zaktualizowali profil.`,
  notTold: "Partnerzy nie są informowani, że zostali zasugerowani.",
  howOrdered: "Jak porządkowane są sugestie",
  notSuggested: "Partnerzy są sugerowani dla zapotrzebowań, które wymagają partnerów i nie są zamknięte ani obsadzone.",
  backToRequirement: "Wróć do zapotrzebowania",
  tooManySearches: "Zbyt wiele wyszukiwań. Odczekaj minutę i spróbuj ponownie.",
  draftPreview: "To zapotrzebowanie jest szkicem. Te sugestie to podgląd; opublikuj zapotrzebowanie, aby współpracować z partnerami.",
} satisfies Translation<typeof en>;
