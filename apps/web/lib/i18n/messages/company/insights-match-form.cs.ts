import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match-form";

export default {
  ariaLabel: "Co potřebujete",
  failureTitle: "Shody se nepodařilo najít",
  destination: "Cílová země",
  chooseCountry: "Vyberte zemi",
  industry: "Odvětví",
  chooseIndustry: "Vyberte odvětví",
  occupation: "Povolání",
  searchOccupation: "Vyhledejte povolání",
  noOccupation: "Žádné odpovídající povolání",
  workers: "Počet pracovníků",
  start: "Datum nástupu",
  recruitment: "Typ náboru",
  chooseRecruitment: "Vyberte typ náboru",
  submit: "Najít shody",
  submitting: "Hledají se shody...",
  notInPlan: "CHARA Match je součástí každého placeného tarifu pro zaměstnavatele.",
  upgrade: "Přejít na vyšší tarif",
  askOwner: "Požádejte vlastníka nebo správce vaší organizace, aby vybral tarif.",
  tooManySearches: "Příliš mnoho vyhledávání. Počkejte prosím minutu a zkuste to znovu.",
  errors: {
    selectCountry: "Vyberte zemi ze seznamu.",
    selectIndustry: "Vyberte odvětví ze seznamu.",
    selectOccupation: "Vyberte povolání ze seznamu.",
    enterWorkers: "Zadejte počet pracovníků.",
    workersRange: (max: number) => `Zadejte celé číslo od 1 do ${formatCount(max, "cs")}.`,
    enterStart: "Zadejte datum nástupu.",
    validDate: "Vyberte platné datum.",
    startInPast: "Datum nástupu nemůže být v minulosti.",
    startTooLate: "Vyberte datum nástupu v příštích 3 letech.",
    selectRecruitment: "Vyberte typ náboru.",
    checkValue: "Zkontrolujte tuto hodnotu a zkuste to znovu.",
  },
} satisfies Translation<typeof en>;
