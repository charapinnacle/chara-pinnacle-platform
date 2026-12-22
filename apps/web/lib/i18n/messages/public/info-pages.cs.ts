import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./info-pages";

const B = BRAND_NAME;

export default {
  about: {
    title: `O ${B}`,
    lead: "Budujeme globální síť pracovní síly",
    whoConnectsHeading: `Koho ${B} propojuje`,
    whoConnects: `${B} propojuje pracovníky a zaměstnavatele. Platforma jim umožňuje najít se navzájem, vytvářet strukturované profily, nacházet příležitosti a navazovat profesní kontakty. Náborové společnosti a agentury práce přibudou v pozdější fázi.`,
    howWeWorkHeading: "Jak pracujeme",
    howWeWork: "Soukromí je výchozí, nabídky práce se zobrazují podle stejných pravidel pro všechny a pravidla platformy jsou veřejná.",
    whoIsBehindHeading: `Kdo stojí za ${B}`,
    whoIsBehind: `Údaje o společnosti, která provozuje ${B}, najdete na stránce <imprint>Údaje o provozovateli</imprint>. Chcete-li nás kontaktovat, viz <contact>Kontakt</contact>.`,
  },
  contact: {
    title: "Kontakt",
    lead: "Napište nám nebo kontaktům pro otázky týkající se vašich údajů.",
    detailsHeading: "Kontaktní údaje",
    complaintsHeading: "Stížnosti",
    complain:
      "Chcete-li si stěžovat na nabídku práce, účet, platbu nebo rozhodnutí, <link>podejte stížnost</link> ze svého účtu a přiložte důkazy. Bez účtu napište na adresu uvedenou výše.",
    process: (document: string) => `Jak vyřizujeme stížnosti, popisuje dokument <link>${document}</link>.`,
  },
  imprint: {
    title: "Údaje o provozovateli",
    lead: "Informace o společnosti, která provozuje tento web.",
    legalEntity: "Právnická osoba",
  },
  trustSafety: {
    title: "Důvěra a bezpečnost",
    lead: `Na co se můžete spolehnout, když používáte ${B} jako pracovník nebo zaměstnavatel.`,
    payingHeading: "Důvěru si nekoupíte",
    paying:
      "Zaplacení tarifu neznamená, že je organizace ověřená, a neposouvá její nabídky výš ve výsledcích hledání. Každá volná nabídka se zobrazuje podle stejných pravidel bez ohledu na tarif zaměstnavatele.",
    documentsHeading: "Vaše dokumenty zůstávají soukromé",
    documents: `Dokumenty, které nahrajete, jsou ve výchozím nastavení soukromé. Zaměstnavatel dokument uvidí, jen když ho sdílíte se svou žádostí, a stažením žádosti sdílení končí. Zaměstnanci ${B} vaše dokumenty otevřít nemohou.`,
    moderatedHeading: "Nabídky práce jsou moderovány",
    moderated: "Nabídku, která porušuje naše pravidla, lze skrýt z veřejných stránek. Zaměstnavatel se dozví proč a může podat odvolání.",
    reportingHeading: "Nahlašování",
    reporting: `Pokud je nabídka práce, společnost nebo stránka na ${B} nezákonná, zavádějící nebo porušuje naše pravidla, dejte nám vědět. Nepotřebujete účet a každé nahlášení dostane referenční číslo.`,
    reportJob: "Nahlásit nabídku",
    reportCompany: "Nahlásit společnost",
    reportProfile: "Nahlásit profil",
    reportContent: "Nahlásit obsah",
    myReports: "Pokud máte účet, v sekci <link>Moje hlášení</link> uvidíte, co se s vašimi hlášeními stalo.",
    rulesHeading: "Pravidla a stížnosti",
    rules: "Pravidla, která platí pro všechny, i postup podání stížnosti jsou sepsané.",
    makeComplaint: "Podat stížnost",
  },
} satisfies Translation<typeof en>;
