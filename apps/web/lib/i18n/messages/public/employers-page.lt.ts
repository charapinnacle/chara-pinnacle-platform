import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./employers-page";

export default {
  eyebrow: "Darbdaviams",
  heading: "Samdykite iš pasaulinio darbo jėgos tinklo.",
  lead: "Paskelbkite darbo skelbimą, vertinkite visus kandidatus viename sraute ir informuokite juos kiekviename etape.",
  seePricing: "Žiūrėti kainas",
  stepsEyebrow: "Kaip vyksta samdymas",
  stepsTitle: "Nuo darbo skelbimo iki įdarbinimo per tris žingsnius.",
  steps: [
    {
      title: "Paskelbkite darbo skelbimą",
      text: "Nurodykite vietą, atlyginimą, sąlygas, apgyvendinimą ir pagalbą su viza bei tai, ar laukiate vietinių, ar užsienio kandidatų.",
    },
    {
      title: "Vertinkite kandidatus viename sraute",
      text: "Perkelkite kiekvieną kandidatą per etapus, rašykite pastabas komandai ir sudarykite trumpąjį sąrašą, jei tai įtraukta į jūsų planą.",
    },
    { title: "Įdarbinkite ir informuokite visus", text: "Kandidatas kiekvieną paraiškos etapą stebi savo suvestinėje." },
  ],
  factsEyebrow: "Ką gaunate",
  factsTitle: "Sukurta komandoms, kurios samdo kartu.",
  factsLabel: "Ką gauna jūsų organizacija",
  facts: [
    { title: "Jūsų komanda su vaidmenimis", text: "Pakvieskite kolegas kaip administratorius ar narius, kiek leidžia jūsų plano komandos dydis." },
    {
      title: "Dviejų veiksmų patvirtinimas",
      text: "Savininkai ir administratoriai patvirtina antrąjį veiksmą prieš atverdami kandidatus, komandą, įmonės profilį ar atsiskaitymus.",
    },
    {
      title: "Saugiai atveriami dokumentai",
      text: "Kandidatų dokumentai atveriami per laiko ribojamas nuorodas, o kandidatas mato, kuri organizacija juos atvėrė.",
    },
    {
      title: "Pranešimai ir moderavimas",
      text: "Bet kas gali pranešti apie darbo skelbimą, o pasitikėjimo ir saugumo komanda gali jį paslėpti nurodžiusi rašytinę priežastį.",
    },
  ],
  pricing: "Kainos",
  perExcludingVat: (per: string) => `${per}, be PVM`,
  planName: (name: string) => `Planas: ${name}.`,
  freeTrial: (days: number) =>
    `Nemokamas bandomasis laikotarpis – ${days} ${plural("lt", days, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}.`,
  higherPlans: "Aukštesnius planus rasite kainų puslapyje.",
  plansOnPricingPage: "Planus ir jų kainas rasite kainų puslapyje.",
  seeAllPlans: "Žiūrėti visus planus",
  readyToHire: "Pasiruošę samdyti?",
} satisfies Translation<typeof en>;
