import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-page";

export default {
  checkoutTitle: "Patvirtinkite planą",
  checkout: "Apmokėjimas",
  beforeYouContinue: "Prieš tęsdami",
  cardOnProvider: `Kortelės duomenis įvedate mūsų mokėjimų paslaugų teikėjo puslapyje. ${BRAND_NAME} niekada nemato ir nesaugo jūsų kortelės duomenų.`,
  changingPlanSoon: "Keisti planą internetu bus galima, kai bus įdiegti mokėjimai.",
  subscribingSoon: "Toliau galite palyginti planus. Prenumeruoti internetu bus galima, kai bus įdiegti mokėjimai.",
  contactToStart: "Norėdami pradėti dabar, <link>susisiekite su mumis</link>.",
  identifier: {
    heading: "Įmonės identifikatorius",
    fallbackKind: "Identifikatorius",
    recorded: (kind: string, identifier: string) => `${kind}: <id>${identifier}</id>.`,
    decides: "Jis lemia, ar jūsų įmonei gali būti suteiktas nemokamas bandomasis laikotarpis. Jis užregistruotas kartu su jūsų įmonės duomenimis.",
    locked: "Kai įmonė pradeda mokėjimą, jo pakeisti nebegalima.",
    correctOnProfile: "<link>Pataisykite jį įmonės profilyje</link>.",
    recordedEditable: (kind: string, identifier: string) => `Užregistruota: ${kind} <id>${identifier}</id>.`,
    explain:
      "Jūsų įmonės identifikatorius lemia, ar jai gali būti suteiktas nemokamas bandomasis laikotarpis. Užregistruokite jį čia arba įveskite rinkdamiesi planą.",
  },
  summary: {
    heading: "Dabartinis planas",
    plan: "Planas",
    status: "Būsena",
    noActivePlan: "Nėra aktyvaus plano",
    freePlan: "Nemokamas planas",
    noSubscription: "Nėra prenumeratos",
    freePlanPartner: "Nemokamas planas. Jūsų įmonės profilis lieka toks pat, o niekas, ką įvedėte, neištrinama.",
    freePlanEmployer: "Nemokamas planas su galimybe tik peržiūrėti ankstesnius kandidatus.",
  },
  choices: {
    heading: "Pasirinkite planą",
    firstPaymentAtOnce: "Pirmasis mokėjimas iš karto",
    firstPaymentOn: (date: string) => `Pirmasis mokėjimas ${date}`,
    freeMonthRan: (date: string) =>
      `Jūsų nemokamas pirmasis mėnuo truko iki ${date}, mokestis nebuvo nuskaičiuotas. Norėdami tęsti, pasirinkite planą.`,
    freeMonthUntil: (date: string) =>
      `Jūsų pirmasis mėnuo nemokamas iki ${date}, mokestis nebuvo nuskaičiuotas. Norėdami tęsti po šios datos, pasirinkite planą.`,
    noSubscription: "Neturite aktyvios prenumeratos, mokestis nebuvo nuskaičiuotas.",
    chooseThisPlan: "Pasirinkti šį planą",
    startTrial: (days: number) => `Pradėti ${days} d. nemokamą bandomąjį laikotarpį`,
    subscribe: "Prenumeruoti",
    noFreeTrial: "Be nemokamo bandomojo laikotarpio",
    chooseNamed: (plan: string) => `Pasirinkti planą „${plan}“`,
    startTrialOf: (days: number, plan: string) => `Pradėti plano „${plan}“ ${days} d. nemokamą bandomąjį laikotarpį`,
    subscribeTo: (plan: string) => `Prenumeruoti planą „${plan}“`,
  },
  actions: {
    heading: "Planas, mokesčių duomenys ir sąskaitos",
    provider: `Juos tvarkote mūsų mokėjimų paslaugų teikėjo puslapyje. ${BRAND_NAME} niekada nemato ir nesaugo jūsų kortelės duomenų.`,
    changeTaxDetails: "Keisti mokesčių duomenis",
    viewInvoices: "Peržiūrėti sąskaitas",
  },
  usage: {
    heading: "Naudojimas",
    notIncluded: "Neįeina į jūsų planą",
    limitReached: "Pasiektas limitas",
    overLimit: "Viršytas limitas",
    upgrade: "Pasirinkti aukštesnį planą",
    upgradeNamed: (name: string) => `Pasirinkti aukštesnį planą (${name})`,
    overLimitNotEnforced: "Tai daugiau, nei apima jūsų planas. Šiuo metu niekas neblokuojama.",
    overLimitKept: {
      active_jobs: "Esami darbo skelbimai lieka atviri. Naujų atidaryti negalima, kol naudojimas nesumažės žemiau limito.",
      members: "Esami nariai lieka. Naujų pakviesti negalima, kol naudojimas nesumažės žemiau limito.",
      markets: "Aptarnaujamos šalys lieka jūsų profilyje. Naujų pridėti negalima, kol naudojimas nesumažės žemiau limito.",
      listed_occupations: "Nurodytos profesijos lieka jūsų profilyje. Naujų pridėti negalima, kol naudojimas nesumažės žemiau limito.",
      workforce_listings: "Jūsų skelbimai lieka. Naujų pridėti negalima, kol naudojimas nesumažės žemiau limito.",
      active_requirements:
        "Atviri poreikiai lieka atviri. Naujų paskelbti ar vėl atidaryti negalima, kol naudojimas nesumažės žemiau limito.",
    },
  },
  pastDue: {
    paymentFailedOn: (date: string) => `Mokėjimas nepavyko <time>${date}</time>.`,
    graceEnded: "Lengvatinis laikotarpis baigėsi. Atnaujinkite mokėjimo būdą dabar.",
    updateBefore: (date: string) => `Atnaujinkite mokėjimo būdą iki <time>${date}</time>, kad išlaikytumėte savo planą.`,
    updatePaymentMethod: "Atnaujinti mokėjimo būdą",
  },
} satisfies Translation<typeof en>;
