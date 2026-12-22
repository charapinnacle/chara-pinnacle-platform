import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-lifecycle";

export default {
  publish: { label: "Opublikuj", done: "Oferta pracy została opublikowana" },
  reopen: { label: "Otwórz ponownie", done: "Oferta pracy jest ponownie otwarta" },
  pause: { label: "Wstrzymaj", done: "Oferta pracy została wstrzymana" },
  close: {
    label: "Zamknij",
    done: "Oferta pracy została zamknięta",
    confirm: {
      title: "Zamknąć tę ofertę pracy?",
      body: "Od razu znika ze stron publicznych i nie przyjmuje nowych aplikacji. Możesz ją później ponownie otworzyć.",
      button: "Zamknij ofertę",
    },
  },
  fill: {
    label: "Oznacz jako obsadzoną",
    done: "Oferta pracy została oznaczona jako obsadzona",
    confirm: {
      title: "Oznaczyć tę ofertę pracy jako obsadzoną?",
      body: "Tego nie można cofnąć. Obsadzonej oferty nie można już zmienić, a od razu znika ona ze stron publicznych.",
      button: "Oznacz jako obsadzoną",
    },
  },
  staleOpen: (days: number) =>
    `Otwarta dłużej niż ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
  inProgress: (count: number) =>
    plural("pl", count, {
      one: `${count} aplikacja jest nadal w toku`,
      few: `${count} aplikacje są nadal w toku`,
      many: `${count} aplikacji jest nadal w toku`,
      other: `${count} aplikacji jest nadal w toku`,
    }),
  cityBeforePublishing: "Przed publikacją wpisz miasto.",
  cityOfVacancy: "Wpisz miasto oferty pracy.",
} satisfies Translation<typeof en>;
