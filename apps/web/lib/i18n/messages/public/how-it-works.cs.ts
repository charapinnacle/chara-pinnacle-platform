import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./how-it-works";

const B = BRAND_NAME;

export default {
  title: `Jak funguje ${B}`,
  lead: "Jedno místo, kde pracovníci najdou nabídky práce a zaměstnavatelé uchazeče.",
  forWorkers: "Pro pracovníky",
  forEmployers: "Pro zaměstnavatele",
  workerSteps: [
    { title: "Vytvořte si profil", text: "Založte si účet a vyplňte profil: profese, dovednosti, jazyky, praxe a dokumenty." },
    { title: "Hledejte nabídky práce", text: "Hledejte volná místa podle země, profese, odvětví, mzdy a dalších kritérií." },
    { title: "Podejte žádost", text: "Podejte žádost o nabídku práce a zvolte, které dokumenty smí zaměstnavatel vidět." },
    { title: "Sledujte svou žádost", text: "Sledujte každou žádost v přehledu průběhu, dokud zaměstnavatel nerozhodne." },
  ],
  employerSteps: [
    { title: "Zaregistrujte se", text: "Zaregistrujte svou organizaci a pozvěte svůj tým." },
    { title: "Zveřejněte", text: "Zveřejněte nabídku práce s místem, mzdou a podmínkami." },
    {
      title: "Posuzujte uchazeče",
      text: "Posuzujte uchazeče, posouvejte je fázemi výběrového procesu a ty nejlepší zařaďte do užšího výběru.",
    },
    {
      title: "Zvolte tarif",
      text: "Zvolte tarif na stránce fakturace své organizace, až budete potřebovat více nabídek nebo členů týmu.",
    },
  ],
} satisfies Translation<typeof en>;
