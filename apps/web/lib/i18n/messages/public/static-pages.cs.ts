import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./static-pages";

const B = BRAND_NAME;

export default {
  home: { title: `${B} — globální síť pracovní síly`, description: `${B} propojuje pracovníky a zaměstnavatele: jeden profil, volná místa a každá žádost sledovaná až do rozhodnutí.` },
  jobs: { title: `Najít práci — ${B}`, description: `Hledejte volná místa zaměstnavatelů na ${B} podle země, profese, odvětví, mzdy, ubytování a podpory s vízem.` },
  pricing: { title: `Ceník — ${B}`, description: `${B} je pro pracovníky zdarma. Prohlédněte si tarify a ceny pro zaměstnavatele, kteří zveřejňují nabídky a posuzují uchazeče.` },
  howItWorks: { title: `Jak funguje ${B}`, description: `Jak pracovníci a zaměstnavatelé používají ${B} krok za krokem: od profilu a hledání až po žádost a rozhodnutí.` },
  employers: { title: `Pro zaměstnavatele — ${B}`, description: `Najímejte přes ${B}: zveřejněte nabídku, posuzujte uchazeče v jednom procesu a informujte je v každé fázi.` },
  trustSafety: { title: `Důvěra a bezpečnost — ${B}`, description: `Jak ${B} zachází s nabídkami, dokumenty a stížnostmi: soukromé dokumenty, moderované nabídky a veřejná pravidla.` },
  about: { title: `O nás — ${B}`, description: `Co je ${B}, co nabízí pracovníkům a zaměstnavatelům a kde najdete společnost, která platformu provozuje.` },
  contact: { title: `Kontakt — ${B}`, description: `Jak kontaktovat ${B}, kontakty pro soukromí a ochranu osobních údajů a kam poslat stížnost na nabídku práce.` },
  imprint: { title: `Údaje o provozovateli — ${B}`, description: `Právní údaje společnosti, která provozuje ${B}: název, adresa, registrace a kontaktní údaje.` },
} satisfies Translation<typeof en>;
