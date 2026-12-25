import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./home";

const B = BRAND_NAME;

export default {
  heading: "Globální síť pracovní síly",
  lead: "Spojte se s lidmi a společnostmi, které vám pomohou vybudovat tým.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "Jeden profesní profil. Mnoho příležitostí.",
    factsLabel: "Co vám dává CHARA Passport",
    facts: [
      {
        title: "Jeden profil pro každou žádost",
        text: "Popište svou práci jednou a pak se ucházejte o jakoukoli volnou nabídku, aniž byste cokoli přepisovali.",
      },
      {
        title: "Vy rozhodujete, kdo uvidí vaše dokumenty",
        text: "Dokumenty jsou ve výchozím nastavení soukromé a sdílejí se jen se zaměstnavatelem, kterému pošlete žádost.",
      },
      { title: "Vidíte, kdo je otevřel", text: "Protokol přístupů ukazuje, která organizace otevřela který dokument a kdy." },
      { title: "Pracovníci nikdy neplatí", text: "Vytvoření profilu, hledání i podávání žádostí jsou zdarma." },
    ],
  },
  statistics: {
    heading: "Globální síť pracovní síly",
    workers: "Pracovníci",
    employers: "Zaměstnavatelé",
    activeJobs: "Aktivní nabídky práce",
    countries: "Země",
  },
  closing: {
    title: "Vaše pracovní síla. Vaše síť. Jedna platforma.",
    join: `Připojte se k ${B}`,
    startHiring: "Začněte nabírat",
  },
} satisfies Translation<typeof en>;
