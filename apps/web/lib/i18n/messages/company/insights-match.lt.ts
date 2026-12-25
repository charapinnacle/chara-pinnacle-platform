import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match";

export default {
  intro:
    "Nurodykite, ko jums reikia, ir pamatysite platformos darbuotojus bei partnerių įmones, kurios tam tinka, ir kodėl. Atitikmenys nustatomi pagal struktūrizuotus profilių ir skelbimų duomenis taikant dokumentuotas taisykles, vienodas visoms įmonėms.",
  runGone: "Šis atitikmuo nebepasiekiamas. Atitikmenys saugomi 90 dienų; paleiskite paiešką iš naujo žemiau.",
  unavailableForOrg: "CHARA Match šiai organizacijai nepasiekiamas.",
  kindLabels: { worker: "Darbuotojai", recruitment_partner: "Įdarbinimo partneriai", staffing_partner: "Laikinojo įdarbinimo partneriai" },
  noMatches: {
    worker: "Tinkamų darbuotojų nerasta",
    recruitment_partner: "Tinkamų įdarbinimo partnerių nerasta",
    staffing_partner: "Tinkamų laikinojo įdarbinimo partnerių nerasta",
  },
  disclaimer: "Atitikmenys pagrįsti darbuotojų ir įmonių įvestais profilio duomenimis. Jie negarantuoja nei prieinamumo, nei sėkmingo įdarbinimo.",
  whyThisMatch: "Kodėl tinka",
  score: (score: number) => `Atitikimo balas: ${formatCount(score, "lt")} iš 100`,
  matches: "Atitikmenys",
  workersLater: "Darbuotojų profilius, sudarančius šį skaičių, bus galima peržiūrėti, kai platformoje veiks darbuotojų paieška.",
  unavailable: "Šie atitikmenys šiai organizacijai nepasiekiami.",
  tryAnother: "Pabandykite kitą profesiją, paskirties šalį arba įdarbinimo tipą.",
  showMore: "Rodyti daugiau atitikmenų",
  backToFirst: "Grįžti į pirmą puslapį",
  networkTitle: "Potencialus darbo jėgos tinklas",
  noWorkforce: "Šie partneriai pradžios datai dar nenurodė jokios darbo jėgos",
  workforceListed: (range: string) => `Darbuotojai, kuriuos šie partneriai nurodė kaip prieinamus: ${range}`,
  sourceCountries: (names: string) => `Galimos kilmės šalys: ${names}`,
  noSourceCountries: "Kilmės šalių dar nenurodyta",
  viewMatches: "Peržiūrėti atitikmenis",
  fewerMatchingWorkers: (threshold: number) => `Tinkamų darbuotojų: mažiau nei ${formatCount(threshold, "lt")}`,
  matchingWorkers: (count: number) => `Tinkamų darbuotojų: ${formatCount(count, "lt")}`,
  recruitmentPartners: (count: number) => `Įdarbinimo partnerių: ${formatCount(count, "lt")}`,
  staffingPartners: (count: number) => `Laikinojo įdarbinimo partnerių: ${formatCount(count, "lt")}`,
  points: (points: number) =>
    `${formatCount(points, "lt")} ${plural("lt", points, { one: "taškas", few: "taškai", many: "taško", other: "taškų" })}`,
  reasons: {
    worksAs: (occupation: string) => `Profesija: ${occupation}`,
    supplies: (occupation: string) => `Tiekiami darbuotojai: ${occupation}`,
    mayWorkIn: (countries: string) => `Leidimas dirbti: ${countries}`,
    wantsToWorkIn: (countries: string) => `Norimos darbo šalys: ${countries}`,
    serves: (countries: string) => `Aptarnaujamos šalys: ${countries}`,
    sourcesFrom: (countries: string) => `Darbuotojų kilmės šalys: ${countries}`,
    worksIn: (industry: string) => `Sektorius: ${industry}`,
    workforceByStart: (range: string) => `Darbuotojai, nurodyti kaip prieinami iki pradžios datos: ${range}`,
    availableNow: "Gali pradėti dabar",
    availableFrom: (date: string) => `Gali pradėti nuo ${date}`,
  },
} satisfies Translation<typeof en>;
