import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-employers";

export default {
  title: "Rasti darbdavių",
  intro:
    "Darbdaviai, turintys viešą įmonės puslapį, ir atviri darbo užsakymai, kuriuos galite įvykdyti, pirmiausia su naujausia veikla. Jei darbdavys pasirinko nebūti nurodytas, jo darbo užsakymas rodomas atskirai kaip „Įmonė nenurodyta“.",
  howOrdered: "Kaip rikiuojami rezultatai",
  someFiltersIgnored: "Kai kurių filtrų nepaisyta",
  jobOrdersOf: (name: string) => `Darbo užsakymai: ${name}`,
  whyOnlyTitle: (title: string) => `Kodėl rodomas tik pavadinimas: ${title}`,
  openJobOrder: "Atidaryti darbo užsakymą",
  refusals: {
    not_listed: "Darbdavių paieška skirta įmonėms, įtrauktoms į partnerių katalogus. Jūsų įmonė dar neįtraukta.",
    profile_hidden: "Mūsų komanda paslėpė jūsų įmonės profilį, todėl darbdavių paieška jūsų įmonei neprieinama.",
    organization_suspended: "Jūsų įmonės veikla sustabdyta, todėl darbdavių paieška jai neprieinama.",
    plan_required: "Darbdavių paieška įtraukta į mokamus partnerių planus. Pasirinkite planą, kad galėtumėte ieškoti darbdavių ir jų darbo užsakymų.",
  },
  choosePlan: "Pasirinkti planą",
  seeReview: "Peržiūrėti jūsų įmonės patikrą",
  seeDecision: "Peržiūrėti sprendimą",
  askOwner: "Paprašykite savo įmonės savininko arba administratoriaus pasirinkti planą.",
  tooManySearches: "Per daug paieškų. Palaukite minutę ir bandykite dar kartą.",
  advancedRequired: "Profesijos ir dydžio filtrai prieinami Professional plane.",
  searchWithoutThem: "Ieškoti be jų",
  noMatchTitle: "Filtrus atitinkančių darbdavių ar darbo užsakymų nėra",
  noneTitle: "Jūsų profilį atitinkančių darbdavių ar darbo užsakymų dar nėra",
  noMatchDescription: "Naudokite mažiau filtrų arba pasirinkite kitą paskirties šalį.",
  noneDescription: "Darbdaviai čia atsiranda, kai paskelbia įmonės puslapį arba darbo užsakymą šalims, kuriose veikiate.",
  clearFilters: "Išvalyti filtrus",
  editWhereYouServe: "Redaguoti „Kur veikiate“",
  results: "Darbdaviai ir darbo užsakymai",
  showMore: "Rodyti daugiau rezultatų",
  backToFirstPage: "Grįžti į pirmą puslapį",
  savedSearches: "Išsaugotos paieškos",
  noSavedSearches: "Išsaugotų paieškų dar nėra. Pasirinkite filtrus ir paspauskite „Išsaugoti paiešką“.",
  resultsShown: (count: number) =>
    plural("lt", count, {
      one: `Rodomas ${formatCount(count, "lt")} rezultatas`,
      few: `Rodomi ${formatCount(count, "lt")} rezultatai`,
      many: `Rodoma ${formatCount(count, "lt")} rezultato`,
      other: `Rodoma ${formatCount(count, "lt")} rezultatų`,
    }),
  resultsShownMore: (count: number) =>
    plural("lt", count, {
      one: `Rodomas ${formatCount(count, "lt")} rezultatas, daugiau – kitame puslapyje`,
      few: `Rodomi ${formatCount(count, "lt")} rezultatai, daugiau – kitame puslapyje`,
      many: `Rodoma ${formatCount(count, "lt")} rezultato, daugiau – kitame puslapyje`,
      other: `Rodoma ${formatCount(count, "lt")} rezultatų, daugiau – kitame puslapyje`,
    }),
  vacancies: (count: number) =>
    plural("lt", count, {
      one: `${formatCount(count, "lt")} viešas darbo skelbimas`,
      few: `${formatCount(count, "lt")} vieši darbo skelbimai`,
      many: `${formatCount(count, "lt")} viešo darbo skelbimo`,
      other: `${formatCount(count, "lt")} viešų darbo skelbimų`,
    }),
  jobOrders: (count: number) => `Jums atviri darbo užsakymai: ${formatCount(count, "lt")}`,
  jobOrdersNewest: (count: number, shown: number) =>
    `Jums atviri darbo užsakymai: ${formatCount(count, "lt")}, rodomi naujausi: ${formatCount(shown, "lt")}`,
  atLeastWorkers: (count: number) => `Mažiausiai darbuotojų: ${formatCount(count, "lt")}`,
  actions: {
    releaseOff: "Darbdavių paieška šiuo metu neprieinama.",
    chooseFilter: "Norėdami išsaugoti paiešką, pasirinkite bent vieną filtrą.",
    notInPlan: "Išsaugotos paieškos prieinamos Professional ir Enterprise planuose.",
    invalid: "Norėdami išsaugoti paiešką, pasirinkite filtrus iš sąrašų.",
    alreadyDeleted: "Ši išsaugota paieška jau ištrinta.",
  },
} satisfies Translation<typeof en>;
