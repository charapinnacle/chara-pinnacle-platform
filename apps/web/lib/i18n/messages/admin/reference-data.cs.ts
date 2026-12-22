import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./reference-data";

export default {
  name: "Název",
  searchWords: "Hledaná slova",
  edit: "Upravit",
  editTitle: (name: string) => `Upravit: ${name}`,
  saved: (name: string) => `Uloženo: ${name}`,
  none: "Žádná",
  actions: "Akce",
  errors: {
    nameTooShort: "Název musí mít alespoň 2 znaky.",
    nameTooLong: "Název může mít nejvýše 120 znaků.",
    nameControl: "Název nesmí obsahovat řídicí znaky.",
    tooManyWords: (max: number) => `Zadejte nejvýše ${max} hledaných slov.`,
    wordTooLong: (max: number) => `Každé hledané slovo může mít nejvýše ${max} znaků.`,
    nameLength: "Zadejte název o délce 2 až 120 znaků.",
  },
  industries: {
    title: "Odvětví",
    intro: "Odvětví, ze kterých vybírají společnosti, nabídky práce a kandidáti. Změna se ihned projeví ve všech seznamech odvětví a zapíše se do auditního protokolu.",
    failure: "Odvětví nebylo uloženo",
    add: "Přidat odvětví",
    addTitle: "Nové odvětví",
    nameHint: "Tak, jak ho zobrazuje každý seznam odvětví.",
    wordsHint: "Oddělená čárkami, například logistika, nákladní doprava, sklad. Zadáním kteréhokoli z nich se najde toto odvětví.",
    save: "Uložit odvětví",
    listDescription: "Každé odvětví se najde podle názvu a podle hledaných slov.",
    industry: "Odvětví",
    otherTitle: "Uvedeno u „Jiné“",
    otherDescription:
      "Co společnosti napsaly, když zvolily „Jiné“. U názvu, který se často opakuje, přidejte hledané slovo k odvětví nebo přidejte nové odvětví.",
    noOther: "Zatím žádná společnost nezvolila „Jiné“",
    companies: "Společnosti",
    nameTaken: "Jiné odvětví už má tento název.",
    limitReached: "Další odvětví nelze přidat: všechny čtyři volné kódy jsou použity.",
  },
  occupations: {
    title: "Profese",
    intro:
      "Profese, ze kterých vybírají kandidáti, nabídky práce a partneři, jedna pro každou skupinu ISCO-08. Aby název pozice, který lidé zadávají, našel svou profesi, přidejte ho jako hledané slovo. Změna se ihned projeví ve všech seznamech profesí a zapíše se do auditního protokolu.",
    failure: "Profese nebyla uložena",
    nameHint: "Tak, jak ji zobrazuje každý seznam profesí.",
    wordsHint: "Oddělená čárkami, například DevOps, backend, full stack. Zadáním kteréhokoli z nich se najde tato profese.",
    save: "Uložit profesi",
    find: "Najít profesi",
    findHint: "Část názvu, hledané slovo nebo kód.",
    noMatch: "Žádná profese neodpovídá",
    occupation: "Profese",
    code: "Kód",
    nameTaken: "Jiná profese už má tento název.",
  },
} satisfies Translation<typeof en>;
