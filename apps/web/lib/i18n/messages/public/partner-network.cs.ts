import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-network";

export default {
  eyebrow: "Partnerská síť",
  heading: "Pro náborové společnosti a agentury práce",
  forPartnersLink: "Jak to funguje pro partnery",
  forPartnersLead: "Zařaďte svou společnost do partnerských adresářů, kde zaměstnavatelé hledají náborové partnery a agentury práce.",
  howItWorks: "Jak to funguje",
  getStarted: "Začněte",
  recruitmentHeading: "Náborové společnosti",
  recruitmentText: "Zařaďte svou společnost tam, kde zaměstnavatelé hledají náborové partnery podle země, profese a odvětví.",
  staffingHeading: "Agentury práce",
  staffingText: "Ukažte, jaké pracovníky a kam můžete poskytnout, aby vás zaměstnavatelé našli, když potřebují personál.",
  employersHeading: "Najděte náborové partnery a agentury práce.",
  employersText:
    "Prohledávejte adresáře náborových společností a agentur práce podle země, profese, odvětví a jazyka. Výsledky jsou seřazeny podle filtrů, kterým odpovídají; žádná společnost si za vyšší pozici neplatí.",
  directories: (recruitment: string, staffing: string) =>
    `Zaměstnavatelé najdou zařazené společnosti v partnerských adresářích: <recruitment>${recruitment}</recruitment> a <staffing>${staffing}</staffing>.`,
  laterPhase: "Požadavky na pracovní sílu a náborové zakázky přijdou v pozdější fázi.",
  jobOrders: "Zaměstnavatelé zveřejňují požadavky na pracovní sílu a zařazené společnosti je najdou jako <link>náborové zakázky</link>.",
  recruitmentSignUp: "Zaregistrovat se jako náborová společnost",
  staffingSignUp: "Zaregistrovat se jako agentura práce",
  recruitmentBrowse: "Zobrazit náborové společnosti",
  staffingBrowse: "Zobrazit agentury práce",
  steps: [
    { title: "Zaregistrujte se", text: "Vytvořte si firemní účet jako náborová společnost nebo agentura práce." },
    {
      title: "Popište svou společnost",
      text: "Doplňte údaje o společnosti, země, které obsluhujete, a profese a odvětví, ve kterých působíte.",
    },
    {
      title: "Získejte zápis do adresáře",
      text: "Po kontrole údajů o společnosti se váš profil objeví v partnerských adresářích, které zaměstnavatelé prohledávají.",
    },
  ],
} satisfies Translation<typeof en>;
