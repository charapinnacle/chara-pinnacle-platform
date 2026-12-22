import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-lifecycle";

export default {
  publish: { label: "Zveřejnit", done: "Nabídka práce je zveřejněna" },
  reopen: { label: "Znovu otevřít", done: "Nabídka práce je znovu otevřená" },
  pause: { label: "Pozastavit", done: "Nabídka práce je pozastavená" },
  close: {
    label: "Uzavřít",
    done: "Nabídka práce je uzavřená",
    confirm: {
      title: "Uzavřít tuto nabídku práce?",
      body: "Okamžitě zmizí z veřejných stránek a nepřijímá nové žádosti. Později ji můžete znovu otevřít.",
      button: "Uzavřít nabídku",
    },
  },
  fill: {
    label: "Označit jako obsazenou",
    done: "Nabídka práce je označena jako obsazená",
    confirm: {
      title: "Označit tuto nabídku práce jako obsazenou?",
      body: "Toto je konečné. Obsazenou nabídku už nelze změnit a okamžitě zmizí z veřejných stránek.",
      button: "Označit jako obsazenou",
    },
  },
  staleOpen: (days: number) =>
    `Otevřená déle než ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
  inProgress: (count: number) =>
    plural("cs", count, {
      one: `${count} žádost se stále vyřizuje`,
      few: `${count} žádosti se stále vyřizují`,
      many: `${count} žádosti se stále vyřizuje`,
      other: `${count} žádostí se stále vyřizuje`,
    }),
  cityBeforePublishing: "Před zveřejněním zadejte město.",
  cityOfVacancy: "Zadejte město nabídky práce.",
} satisfies Translation<typeof en>;
