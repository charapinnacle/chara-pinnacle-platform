import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./employers-page";

export default {
  eyebrow: "Pro zaměstnavatele",
  heading: "Najímejte z globální sítě pracovní síly.",
  lead: "Zveřejněte nabídku, posuzujte všechny uchazeče v jednom procesu a informujte je v každé fázi.",
  seePricing: "Zobrazit ceník",
  stepsEyebrow: "Jak probíhá nábor",
  stepsTitle: "Od nabídky k přijetí ve třech krocích.",
  steps: [
    {
      title: "Zveřejněte nabídku",
      text: "Uveďte místo, mzdu, podmínky, ubytování a podporu s vízem a to, zda vítáte místní, nebo zahraniční uchazeče.",
    },
    {
      title: "Posuzujte uchazeče v jednom procesu",
      text: "Posouvejte každého uchazeče jednotlivými fázemi, přidávejte poznámky pro svůj tým a vytvářejte užší výběr, pokud ho váš tarif zahrnuje.",
    },
    { title: "Přijímejte a informujte všechny", text: "Uchazeč sleduje každou fázi své žádosti ve vlastním přehledu." },
  ],
  factsEyebrow: "Co získáte",
  factsTitle: "Vytvořeno pro týmy, které nabírají společně.",
  factsLabel: "Co získá vaše organizace",
  facts: [
    { title: "Váš tým s rolemi", text: "Pozvěte kolegy jako správce nebo členy, až do velikosti týmu podle vašeho tarifu." },
    {
      title: "Dvoufázové ověření",
      text: "Vlastníci a správci potvrdí druhý krok, než otevřou uchazeče, tým, profil společnosti nebo fakturaci.",
    },
    {
      title: "Bezpečné otevírání dokumentů",
      text: "Dokumenty uchazečů se otevírají přes časově omezené odkazy a uchazeč vidí, která organizace je otevřela.",
    },
    {
      title: "Nahlašování a moderování",
      text: "Kdokoli může nahlásit nabídku práce a tým pro důvěru a bezpečnost ji může skrýt s písemným odůvodněním.",
    },
  ],
  pricing: "Ceník",
  perExcludingVat: (per: string) => `${per}, bez DPH`,
  planName: (name: string) => `Tarif ${name}.`,
  freeTrial: (days: number) =>
    `Zkušební období zdarma: ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
  higherPlans: "Vyšší tarify najdete na stránce ceníku.",
  plansOnPricingPage: "Tarify a jejich ceny najdete na stránce ceníku.",
  seeAllPlans: "Zobrazit všechny tarify",
  readyToHire: "Připraveni nabírat?",
} satisfies Translation<typeof en>;
