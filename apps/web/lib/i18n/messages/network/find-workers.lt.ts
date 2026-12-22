import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers";

export default {
  title: "Rasti darbuotojų",
  intro:
    "Darbuotojai, kurie pasirinko būti matomi įmonėms. Kortelėse matyti, ką darbuotojas dirba, kur gyvena ir nori dirbti bei kada gali pradėti, bet niekada nerodomas vardas, nuotrauka ar kontaktiniai duomenys.",
  howOrdered: "Kaip rikiuojami rezultatai",
  searchingForRequirement: (title: string) => `Ieškoma pagal poreikį <link>${title}</link>. Išsaugotos kortelės saugomos prie jo.`,
  someFiltersIgnored: "Kai kurių filtrų nepaisyta",
  worker: "Darbuotojas",
  findPartnersFrom: (country: string) => `Rasti įdarbinimo partnerių darbuotojams iš šios šalies: ${country}`,
  requestSentOn: (date: string) => `Užklausa išsiųsta <time>${date}</time>`,
  viewFullProfile: "Peržiūrėti visą profilį",
  ofWorker: (label: string) => `: ${label}`,
  refusals: {
    not_listed: "Darbuotojų paieška skirta įmonėms, įtrauktoms į partnerių katalogus. Jūsų įmonė dar neįtraukta.",
    profile_hidden: "Mūsų komanda paslėpė jūsų įmonės profilį, todėl darbuotojų paieška jūsų įmonei neprieinama.",
    organization_suspended: "Jūsų organizacijos veikla sustabdyta, todėl darbuotojų paieška jai neprieinama.",
    plan_required:
      "Darbuotojų paieška įtraukta į mokamus planus. Mokamą planą turinčios įmonės ieško darbuotojų, kurie pasirinko būti matomi, pagal profesiją, šalį, kalbas, patirtį ir galimybę pradėti darbą. Kortelėse niekada nerodomas vardas, nuotrauka ar kontaktiniai duomenys.",
  },
  upgradePlan: "Atnaujinti planą",
  seeReview: "Peržiūrėti jūsų įmonės patikrą",
  seeDecision: "Peržiūrėti sprendimą",
  askOwner: "Paprašykite savo organizacijos savininko arba administratoriaus pasirinkti planą.",
  tooManySearches: "Per daug paieškų. Palaukite minutę ir bandykite dar kartą.",
  advancedRequired:
    "Įgūdžių, kalbų, patirties, sektoriaus, užimtumo rūšies ir teisės dirbti filtrai prieinami Professional ir Enterprise planuose.",
  searchWithoutThem: "Ieškoti be jų",
  results: "Rezultatai",
  noMatchTitle: "Paiešką atitinkančių darbuotojų nėra",
  noMatchDescription: "Naudokite mažiau filtrų arba pasirinkite kitą profesiją.",
  noneVisibleTitle: "Matomų darbuotojų dar nėra",
  noneVisibleDescription: "Darbuotojai čia atsiranda, kai pasirenka būti matomi įmonėms.",
  clearFilters: "Išvalyti filtrus",
  workers: "Darbuotojai",
  showMore: "Rodyti daugiau darbuotojų",
  backToFirstPage: "Grįžti į pirmą puslapį",
  noLongerVisible: "Šis darbuotojas nebėra matomas.",
  noLongerVisibleLabel: "nebematomas darbuotojas",
  savedForRequirement: "Išsaugota šiam poreikiui",
  savedWorkers: "Išsaugoti darbuotojai",
  noSaved: "Išsaugotų darbuotojų dar nėra. Kortelėje paspauskite „Išsaugoti“, kad ji būtų čia.",
  matchedOn: (items: string) => `Atitinka: ${items}`,
  withCountry: (label: string, country: string) => `${label}: ${country}`,
  matchLabels: {
    occupation: "profesija",
    headline: "antraštė",
    skills: "įgūdžiai",
    current_country: "gyvenamoji šalis",
    destination: "paskirties šalis",
    availability: "galimybė pradėti darbą",
    experience: "patirtis",
    industry: "sektorius",
    employment_type: "užimtumo rūšis",
    work_authorization: "teisė dirbti",
  },
  noWorkersFound: "Darbuotojų nerasta.",
  workersShown: (count: number) =>
    plural("lt", count, {
      one: `Rodomas ${formatCount(count, "lt")} darbuotojas. Daugiau – kitame puslapyje.`,
      few: `Rodomi ${formatCount(count, "lt")} darbuotojai. Daugiau – kitame puslapyje.`,
      many: `Rodoma ${formatCount(count, "lt")} darbuotojo. Daugiau – kitame puslapyje.`,
      other: `Rodoma ${formatCount(count, "lt")} darbuotojų. Daugiau – kitame puslapyje.`,
    }),
  workersFound: (count: number) =>
    plural("lt", count, {
      one: `Rastas ${formatCount(count, "lt")} darbuotojas.`,
      few: `Rasti ${formatCount(count, "lt")} darbuotojai.`,
      many: `Rasta ${formatCount(count, "lt")} darbuotojo.`,
      other: `Rasta ${formatCount(count, "lt")} darbuotojų.`,
    }),
  directContact: {
    partner_required: "Susisiekite per licencijuotą partnerį",
    blocked: "Tiesioginis kontaktas neleidžiamas",
  },
  actions: {
    releaseOff: "Darbuotojų paieška šiuo metu neprieinama.",
    notVisible: "Šis darbuotojas darbuotojų paieškoje nebėra matomas.",
    requirementClosed: "Kortelių šiam poreikiui nebegalima išsaugoti, nes jis uždarytas.",
    notInPlan: "Darbuotojų paieška įtraukta į mokamus planus.",
  },
} satisfies Translation<typeof en>;
