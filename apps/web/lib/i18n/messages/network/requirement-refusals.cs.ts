import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-refusals";

export default {
  requirement: {
    releaseOff: "Požadavky na pracovní sílu teď nelze měnit.",
    suspended: "Tato organizace je pozastavena, takže její požadavky na pracovní sílu nelze měnit.",
    notAllowed: "Nemáte oprávnění vytvářet ani upravovat požadavky na pracovní sílu této společnosti.",
    notFound: "Tento požadavek na pracovní sílu se nepodařilo najít.",
    final: "Tento požadavek na pracovní sílu je uzavřený nebo obsazený, takže už ho nelze měnit.",
    stale: "Tento požadavek změnil někdo jiný, načtěte stránku znovu.",
    tooManyChanges: "Dnes bylo provedeno příliš mnoho změn. Zkuste to znovu zítra.",
    hidden: "Tento požadavek na pracovní sílu skryla moderace, takže ho nelze měnit. Důvody a postup odvolání najdete u požadavku.",
  },
  fields: {
    checkValue: "Zkontrolujte tuto hodnotu.",
    startDateRange: "Vyberte datum nástupu od dneška do 3 let dopředu.",
    occupationsRange: "Přidejte 1 až 10 různých profesí, každou s celým počtem pracovníků.",
    quantitiesTotal: "Součet počtů musí odpovídat počtu pracovníků.",
    destinationsRange: "Přidejte až 9 dalších cílových zemí ze seznamu.",
    salaryOrder: "Minimální mzda nemůže být vyšší než maximální.",
    salaryTerms: "Při zadání mzdy vyberte měnu a období výplaty.",
    selectCountry: "Vyberte zemi ze seznamu.",
    selectIndustry: "Vyberte odvětví ze seznamu.",
    selectCurrency: "Vyberte měnu ze seznamu.",
    selectEachOccupation: "Každou profesi vyberte ze seznamu.",
    wholeNumberEach: "Zadejte celý počet pracovníků pro každou profesi.",
    selectEachDestination: "Každou cílovou zemi vyberte ze seznamu.",
  },
  lifecycle: {
    notPossible: "Tato změna není v aktuálním stavu požadavku možná. Načtěte stránku znovu.",
    closesOnPassed: "Datum uzávěrky uplynulo. Než požadavek znovu otevřete, prodlužte ho.",
    extensionLimit: "Tento požadavek už nelze dále prodloužit.",
    startDatePassed: "Datum nástupu uplynulo. Před zveřejněním požadavek upravte a vyberte nové datum nástupu.",
    quantities: "Součet počtů už neodpovídá počtu pracovníků. Před zveřejněním požadavek upravte.",
  },
  vacancies: {
    notOpen: "Nabídky práce lze vytvořit jen z otevřeného požadavku. Načtěte stránku znovu.",
  },
} satisfies Translation<typeof en>;
