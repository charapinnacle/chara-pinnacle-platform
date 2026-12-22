import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boosts";

export default {
  title: "Profilio iškėlimas",
  currentBoost: "Dabartinis iškėlimas",
  boostedUntil: (date: string) => `Jūsų profilis iškeltas iki <time>${date}</time>.`,
  paidUntil: (date: string) => `Jūsų iškėlimas apmokėtas ir galioja iki <time>${date}</time>.`,
  notBoosted: "Jūsų profilis neiškeltas.",
  howItShows:
    "Iškeltas profilis, pažymėtas „Iškelta“, rodomas atskiroje srityje virš jūsų katalogo rezultatų, kai atitinka visus paieškos filtrus, ne daugiau kaip trys įmonės vienu metu. Mokėjimas niekada nekeičia rezultatų tvarkos. <link>Kaip rikiuojami rezultatai</link>",
  boosts: "Iškėlimai",
  paymentsLater: "Iškėlimus bus galima įsigyti, kai bus parengti mokėjimai.",
  membersCannotBuy: "Iškėlimą gali įsigyti tik jūsų įmonės savininkas ir administratoriai.",
  startsAfterCurrent: "Dabar įsigytas iškėlimas prasidės, kai baigsis dabartinis.",
  days: (days: number) => plural("lt", days, { one: `${days} diena`, few: `${days} dienos`, many: `${days} dienos`, other: `${days} dienų` }),
  priceLine: (price: string, days: number) =>
    `${price} už ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}, be PVM`,
  vatNote: "PVM pridedamas atsiskaitant. Iškėlimas yra vienkartinis mokėjimas: jis neatsinaujina ir nekeičia jūsų plano.",
  boostedLabel: "Iškelta",
  boostedCompanies: "Iškeltos įmonės",
  railNote:
    "Mokama vieta. Čia, atskirai nuo rezultatų, rodomos iškeltos įmonės, atitinkančios jūsų paiešką; mokėjimas niekada nekeičia rezultatų tvarkos.",
  rankingBoostCopy:
    "Įdarbinimo agentūra arba laikinojo įdarbinimo įmonė gali sumokėti už savo profilio iškėlimą. Iki trijų iškeltų įmonių, atitinkančių visus jūsų paieškos filtrus, rodomos atskiroje srityje virš rezultatų, kiekviena pažymėta „Iškelta“; kai atitinka daugiau, jos keičiasi kas valandą. Iškėlimas niekada nekeičia nei rezultatų tvarkos, nei to, ar įmonė juose rodoma.",
  basedIn: (country: string) => `Būstinė: ${country}`,
  marketsServed: (countries: string) => `Aptarnaujamos rinkos: ${countries}`,
  recruitsFor: (countries: string) => `Įdarbina šalims: ${countries}`,
  staffingTypes: (types: string) => `Įdarbinimo tipai: ${types}`,
  occupations: (names: string) => `Profesijos: ${names}`,
  failure: "Nepavyko pradėti mokėjimo. Pinigai nenuskaičiuoti. Bandykite dar kartą.",
  refusals: {
    notListed: "Jūsų įmonė galės įsigyti iškėlimą, kai jos profilis bus įtrauktas į katalogą.",
    boostsOff: "Šiuo metu iškėlimų įsigyti negalima.",
    notSoldOnline: "Šio iškėlimo negalima įsigyti internetu. Įkelkite puslapį iš naujo, kad pamatytumėte parduodamus iškėlimus.",
    otherType: "Šis iškėlimas skirtas kito tipo įmonėms.",
    suspended: "Ši organizacija sustabdyta, todėl ji negali įsigyti iškėlimo.",
  },
} satisfies Translation<typeof en>;
