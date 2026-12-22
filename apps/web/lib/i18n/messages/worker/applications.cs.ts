import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./applications";

export default {
  list: {
    title: "Moje žádosti",
    description: "Vaše žádosti o nabídky práce, od nejnovější změny.",
    emptyTitle: "Zatím nemáte žádnou žádost",
    emptyDescription: "Odeslané žádosti se zde zobrazí i s jejich fází.",
    findVacancies: "Najít nabídky práce",
    noMoreOnPage: "Na této stránce už nejsou žádné další žádosti",
    backToFirstPage: "Zpět na první stránku",
    noneInStage: "V této fázi nejsou žádné žádosti",
    clearFilter: "Zrušit filtr",
    appliedOn: (date: string) => `Odesláno <time>${date}</time>`,
    lastUpdate: (date: string) => `Poslední změna <time>${date}</time>`,
    pagination: "Stránkování",
    previousPage: "Předchozí stránka",
    page: (page: number) => `Stránka ${page}`,
    nextPage: "Další stránka",
  },
  detail: {
    title: "Žádost",
    alreadyApplied: "Na tuto nabídku už máte žádost. Tady je.",
    stage: "Fáze",
    applied: "Odesláno",
    nextHeading: "Co obvykle následuje",
    viewVacancy: "Zobrazit nabídku práce",
    coverNote: "Váš motivační dopis",
    timeline: "Časová osa",
    nextSteps: {
      applied: "Zaměstnavatel vaši žádost obdržel. Zaměstnavatelé obvykle otevírají nové žádosti jako první, takže ta vaše by měla být brzy posouzena.",
      viewed: "Zaměstnavatel vaši žádost otevřel. Může vás zařadit do užšího výběru, pozvat na pohovor nebo se rozhodnout nepokračovat.",
      shortlisted: "Zaměstnavatel vás zařadil do užšího výběru. Obvykle se ozve, aby domluvil pohovor nebo požádal o další informace.",
      interview: "Zaměstnavatel s vámi chce mluvit. Sledujte e-mail, kde najdete datum a čas, a připravte si případné otázky.",
      offer: "Zaměstnavatel vám předložil nabídku. Pečlivě si ji přečtěte a než ji přijmete, zeptejte se na vše, co je nejasné.",
      hired: "Zaměstnavatel vás na tuto pozici přijal. O dalších krocích, například o dokumentech a datu nástupu, vás bude informovat.",
      rejected: "Zaměstnavatel vás na tuto pozici nevybral. Vaše ostatní žádosti to neovlivní a stále se můžete ucházet o jiné nabídky.",
      withdrawn: "Tato žádost byla stažena. Zaměstnavatel už nemá přístup ke sdíleným dokumentům.",
    },
    actors: { you: "Vámi", employer: "Zaměstnavatelem", system: "Automaticky" },
    notes: { you: "Vaše poznámka", employer: "Zpráva od zaměstnavatele", system: "Poznámka" },
  },
  apply: {
    title: "Ucházet se",
    applyFor: (title: string) => `Žádost: ${title}`,
    completePassport: "Než se budete ucházet, doplňte svůj CHARA Passport",
  },
} satisfies Translation<typeof en>;
