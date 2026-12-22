import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-pages";

export default {
  vacancies: "Nabídky práce",
  vacancy: "Nabídka práce",
  newVacancy: "Nová nabídka práce",
  editVacancy: "Upravit nabídku",
  preview: "Náhled",
  edit: "Upravit",
  createVacancy: "Vytvořit nabídku",
  noStatus: {
    draft: "Žádné koncepty nabídek",
    open: "Žádné otevřené nabídky",
    paused: "Žádné pozastavené nabídky",
    closed: "Žádné uzavřené nabídky",
    filled: "Žádné obsazené nabídky",
  },
  showAll: "Zobrazit všechny nabídky",
  noneYet: "Zatím žádné nabídky práce",
  noneYetManager: "Vytvořte první nabídku jako koncept a před zveřejněním si prohlédněte její náhled.",
  noneYetMember: "Nabídky práce vaší společnosti vytváří vlastník nebo správce.",
  howToAppeal: "Jak se odvolat",
  showMore: "Zobrazit další nabídky",
  backToNewest: "Zpět na nejnovější nabídky",
  hidden: "Naši moderátoři tuto nabídku skryli, takže není veřejná. Vlastník a správci dostali důvody e-mailem.",
  appealRoute: "Chcete-li se odvolat, postupujte podle stránky <link>Postup pro stížnosti a spory</link>.",
  seeDecision: "Zobrazit rozhodnutí a odvolat se",
  editTheVacancy: "Upravit nabídku práce",
  applicants: "Uchazeči",
  previewAsCandidates: "Náhled tak, jak ji vidí uchazeči",
  editDescription: (title: string, status: string) => `${title}. Stav: ${status}. Uložením se stav nezmění.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. Stav: ${status}. Uložením se stav nezmění a veřejná stránka změny zobrazí okamžitě.`,
  filledFinal: "Tato nabídka je obsazená. Obsazená nabídka je konečná, takže ji už nelze změnit.",
  hiddenEdit:
    "Naši moderátoři tuto nabídku skryli. Uložením změn se znovu nezveřejní; chcete-li se odvolat, postupujte podle stránky <link>Postup pro stížnosti a spory</link>.",
  hiddenEditDecision:
    "Naši moderátoři tuto nabídku skryli. Uložením změn se znovu nezveřejní; chcete-li se odvolat, <link>zobrazte rozhodnutí a odvolejte se</link>.",
  cancelBack: "Zrušit a vrátit se na nabídku",
  goBack: "Zpět na nabídku",
  previewNotPublic: "Náhled - není veřejná",
  newDescription: (name: string) => `${name}. Nabídka se uloží jako koncept a není veřejná.`,
} satisfies Translation<typeof en>;
