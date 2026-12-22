import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./start";

const B = BRAND_NAME;

export default {
  welcomeTitle: "Vítejte",
  company: {
    title: "Řekněte nám o své společnosti",
    partnerDescription: "Náš tým tyto údaje zkontroluje, než vaši společnost zveřejní. Většinu z nich můžete později upravit.",
    employerDescription: "Takto vás vidí uchazeči. Většinu údajů můžete později upravit.",
  },
  worker: {
    title: "Vytvořte si CHARA Passport",
    description: "Jeden profil pro všechny žádosti. Zaměstnavatel ho uvidí, jen když se ucházíte o některou z jeho nabídek práce.",
  },
  chooseKind: {
    title: "Vyberte typ účtu",
    description: `Řekněte nám, jak budete ${B} používat, a přijměte příslušné dokumenty, abyste dokončili vytvoření účtu.`,
  },
  setUp: {
    worker: "Nastavte si účet pracovníka",
    company: "Nastavte si účet zaměstnavatele",
    recruitment_company: "Nastavte si účet náborové společnosti",
    staffing_company: "Nastavte si účet agentury práce",
  },
  documentChanged: "Dokument, který jste přijali při registraci, se změnil nebo nebyl zaznamenán. Chcete-li pokračovat, přijměte aktuální verzi.",
  acceptAndContinue: "Přijmout a pokračovat",
  security: {
    title: "Zabezpečte svůj účet",
    description: `Jako vlastník vidíte dokumenty uchazečů a fakturaci společnosti, proto ${B} před jejich otevřením žádá kód z ověřovací aplikace. Zabere to asi minutu.`,
  },
  welcome: {
    title: (name: string) => `Vítejte v ${B}, ${name}`,
    companyDescription: "Vaše společnost je nastavená a účet chráněný. Vyberte, čím začít.",
    workerDescription: "Váš CHARA Passport je připravený. Vyberte, čím začít.",
    companyTiles: {
      postJob: { title: "Zveřejněte první nabídku práce", text: "Popište pozici a zveřejněte ji." },
      invite: { title: "Pozvěte svůj tým", text: "Najímejte společně s kolegy." },
      plan: { title: "Zkontrolujte svůj tarif", text: "Porovnejte tarify a vyberte si." },
    },
    workerTiles: {
      search: { title: "Hledat práci", text: "Najděte nabídky, které odpovídají vašim dovednostem." },
      passport: { title: "Doplňte svůj CHARA Passport", text: "Přidejte profesi, dovednosti a jazyky." },
      availability: { title: "Nastavte dostupnost", text: "Dejte zaměstnavatelům vědět, kdy můžete nastoupit." },
    },
  },
} satisfies Translation<typeof en>;
