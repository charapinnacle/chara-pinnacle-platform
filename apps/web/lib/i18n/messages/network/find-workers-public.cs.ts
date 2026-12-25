import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-public";

export default {
  title: "Najít pracovníky",
  lead: "Zaměstnavatelé, náborové společnosti a agentury práce s placeným tarifem vyhledávají pracovníky, kteří se rozhodli být k nalezení: podle povolání, země pobytu, zemí, kde chtějí pracovat, jazyků, praxe a dostupnosti.",
  searchHeading: "Hledat pracovníky",
  findWorkersFor: (name: string) => `Najít pracovníky pro: <name>${name}</name>`,
  workerNote: "Vyhledávání pracovníků je pro firmy. Vy rozhodujete, zda vás firmy mohou najít.",
  inPassport: "Vyhledávání pracovníků ve vašem pasu",
  otherNote: "Vyhledávání pracovníků je pro členy zaměstnavatelů, náborových společností a agentur práce.",
  visitorNote: "Přihlaste se firemním účtem a vyhledávejte pracovníky, nebo si prohlédněte tarify, které vyhledávání pracovníků zahrnují.",
  seePlans: "Zobrazit tarify",
  cardHeading: "Co karta ukazuje",
  cardShows:
    "Každý pracovník se zobrazuje jako karta: povolání, titulek, dovednosti, roky praxe, jazyky, dostupnost, země pobytu, preferované země a země, kde smí pracovat, a jen pokud to pracovník povolí, také školení, pracovní historie a preferovaná odvětví.",
  cardNever:
    "Karta nikdy neukazuje jméno pracovníka, fotografii, e-mail, telefonní číslo ani dokumenty, ani názvy dřívějších zaměstnavatelů. Pracovník může kdykoli přestat být k nalezení.",
  fairHeading: "Férové vyhledávání",
  fairFilters:
    "Filtry nikdy nepoužívají citlivé charakteristiky, jako je pohlaví, věk, státní příslušnost nebo náboženství. Počet vyhledávání je omezen a karty nelze exportovat.",
  fairRules:
    "Pokud pravidla země pracovníka neumožňují přímý nábor do vaší cílové země nebo vyžadují licencovaného partnera, karta to uvede a odkáže na náborové partnery.",
} satisfies Translation<typeof en>;
