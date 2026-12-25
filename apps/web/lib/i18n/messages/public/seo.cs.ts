import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./seo";

const B = BRAND_NAME;

export default {
  legalIndexDescription: `Aktuální verze každého právního dokumentu ${B} – podmínek, zásad ochrany osobních údajů a pravidel – s datem zveřejnění. Dokumenty jsou v angličtině.`,
  legalPageDescription: (title: string, version: number, date: string) =>
    `${title} (${B}): verze ${version}, zveřejněno ${date}. Dokument je k dispozici pouze v angličtině.`,
  recruitmentDirectory: {
    title: "Najít náborové partnery",
    description: `Hledejte náborové společnosti na ${B} podle cílové země, profese, zdrojové země, odvětví, jazyka a typu náboru.`,
  },
  staffingDirectory: {
    title: "Najít partnery pro agenturní zaměstnávání",
    description: `Hledejte agentury práce na ${B} podle obsluhovaného trhu, profese, země působení, odvětví, typu služeb a velikosti pracovní síly.`,
  },
  forPartners: {
    title: "Pro náborové společnosti a agentury práce",
    description: `Jak se náborové společnosti a agentury práce zařadí do adresářů ${B}, ve kterých zaměstnavatelé hledají partnery.`,
  },
  jobOrdersDescription: `Jak zaměstnavatelé na ${B} zveřejňují požadavky na pracovní sílu jako náborové zakázky pro náborové společnosti a agentury práce a kdo je vidí.`,
  findCompaniesDescription: `Jak náborové společnosti a agentury práce na ${B} najdou zaměstnavatele s veřejnou stránkou společnosti a otevřenými náborovými zakázkami.`,
  findWorkersDescription: `Jak zaměstnavatelé, náborové společnosti a agentury práce na ${B} najdou pracovníky, kteří chtějí být nalezeni, bez jmen a kontaktů.`,
  requestWorkersDescription: `Jak zaměstnavatelé na ${B} žádají partnery z agentur práce o pracovníky: profese, počet, místo a nástup v jedné žádosti.`,
  rankingDescription: `Parametry, které určují pořadí náborových partnerů a agentur práce ve vyhledávání ${B}, a co o něm nikdy nerozhoduje.`,
  corridorsDescription: `Odkud náboroví partneři a agentury práce na ${B} získávají pracovníky a pro které země pracují, s počty dostupných pracovníků v rozpětích.`,
  corridor: {
    title: (source: string, destination: string) => `Koridor pracovní síly: ${source} – ${destination}`,
    description: (source: string, destination: string) =>
      `Náboroví partneři a agentury práce na ${B} v tomto koridoru. Zdrojová země: ${source}. Cílová země: ${destination}.`,
  },
  jobSearchDescription: (heading: string) => `${heading}: volná místa zaměstnavatelů na ${B}, od nejnovějších, se zaměstnavatelem, místem a mzdou.`,
  network: {
    title: (destination: string) => `Síť pracovní síly: ${destination}`,
    description: (destination: string) => `Náboroví partneři a agentury práce na ${B} podle odvětví, profese a země. Cílová země: ${destination}.`,
  },
  listSeparator: ", ",
  partner: {
    kinds: {
      recruitment_company: "náborová společnost",
      staffing_company: "agentura práce",
    },
    title: (name: string, kind: string, country: string) => `${name} - ${kind}, ${country}`,
    summary: (name: string, kind: string, basedIn: string) => `${name} – ${kind}. Sídlo: ${basedIn}.`,
    summarySources: (name: string, kind: string, basedIn: string, sources: string) =>
      `${name} – ${kind}. Sídlo: ${basedIn}. Země původu pracovníků: ${sources}.`,
    summaryServed: (name: string, kind: string, basedIn: string, served: string) => `${name} – ${kind}. Sídlo: ${basedIn}. Cílové země: ${served}.`,
    summaryBoth: (name: string, kind: string, basedIn: string, sources: string, served: string) =>
      `${name} – ${kind}. Sídlo: ${basedIn}. Země původu pracovníků: ${sources}. Cílové země: ${served}.`,
  },
  company: {
    title: (name: string, country: string) => `${name} - společnost, ${country}`,
    titleIndustry: (name: string, industry: string, country: string) => `${name} - ${industry}, ${country}`,
    description: (name: string, country: string) => `Volná místa: ${name}. Země: ${country}.`,
    descriptionIndustry: (name: string, industry: string, industryLower: string, country: string) =>
      `Volná místa: ${name}. Odvětví: ${industry}. Země: ${country}.`,
  },
} satisfies Translation<typeof en>;
