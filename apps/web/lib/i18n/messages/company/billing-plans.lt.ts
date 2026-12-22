import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./billing-plans";

export default {
  statuses: { trialing: "Bandomasis laikotarpis", active: "Aktyvi", past_due: "Pradelstas mokėjimas", canceled: "Atšaukta", paused: "Pristabdyta" },
  intervals: {
    month: { per: "per mėnesį", every: "kas mėnesį", fromTo: "kas mėnesį" },
    year: { per: "per metus", every: "kas metus", fromTo: "kas metus" },
  },
  pricePer: (price: string, per: string) => `${price} ${per}`,
  priceLine: (pricePer: string) => `${pricePer}, be PVM`,
  shortPriceLine: (pricePer: string) => `${pricePer} be PVM`,
  days: (count: number) => `${count} ${plural("lt", count, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}`,
  freeTrial: (days: number) =>
    `${days} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })} nemokamas bandomasis laikotarpis`,
  upgradeTo: (plan: string) => `Pasirinkti aukštesnį planą „${plan}“`,
  downgradeTo: (plan: string) => `Pasirinkti žemesnį planą „${plan}“`,
  facts: {
    freeMonthUntil: (date: string) => `Nemokamas mėnuo iki ${date}`,
    freeMonthNoCharge: "Kortelės nereikia ir mokestis neimamas. Norėdami tęsti po šios datos, pasirinkite planą.",
    trialEnds: (date: string) => `Bandomasis laikotarpis baigiasi ${date}`,
    paymentFailed: (date: string) => `Mokėjimas nepavyko ${date}`,
    graceEnds: (date: string) => `Lengvatinis laikotarpis baigiasi ${date}`,
    paused: "Pristabdyta: kol prenumerata nebus atnaujinta, taikomas nemokamas planas",
    ends: (date: string) => `Baigiasi ${date}`,
    firstPayment: (price: string, date: string) => `Pirmasis mokėjimas – ${price} be PVM, ${date}`,
    nextInvoice: (date: string) => `Kita sąskaita: ${date}`,
  },
  noCardTrial:
    "Nauja įmonė pirmąjį mėnesį mažiausiu planu naudojasi nemokamai ir be kortelės. Mokestis imamas tik tada, jei pasirenkate planą.",
  trialConversion: (plan: string) =>
    `Pasibaigus bandomajam laikotarpiui, jūsų prenumerata tampa mokamu planu „${plan}“, o mokestis automatiškai nuskaičiuojamas jūsų mokėjimo būdu.`,
  disclosures: {
    trialPeriod: "Bandomasis laikotarpis",
    freeMonthLeft: (days: number) =>
      `Iš jūsų nemokamo pirmojo mėnesio liko ${days} ${plural("lt", days, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}. Kol jis nesibaigs, mokestis neimamas.`,
    trialFree: (days: number) =>
      `Nemokamai ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })} nuo tada, kai patvirtinsite mokėjimo duomenis.`,
    noTrial:
      "Nemokamo bandomojo laikotarpio nėra: ši įmonė jau pasinaudojo nemokamu bandomuoju laikotarpiu, todėl pirmasis mokėjimas atliekamas iš karto.",
    priceAfterTrial: "Kaina po bandomojo laikotarpio",
    price: "Kaina",
    priceText: (priceLine: string) => `${priceLine}.`,
    billingFrequency: "Mokėjimų dažnumas",
    billedEvery: (every: string) => `Mokestis imamas ${every}.`,
    automaticConversion: "Automatinis perėjimas į mokamą planą",
    startsAsPaid: (plan: string, every: string) => `Jūsų prenumerata prasideda mokamu planu „${plan}“ ir automatiškai pratęsiama ${every}.`,
    howToCancel: "Kaip atšaukti",
    cancelBeforeTrialEnds:
      "Atsiskaitymų puslapyje atidarykite „Tvarkyti atsiskaitymą“ ir atšaukite prenumeratą prieš pasibaigiant bandomajam laikotarpiui – mokestis nebus nuskaičiuotas.",
    cancelAnyTime: "Atsiskaitymų puslapyje atidarykite „Tvarkyti atsiskaitymą“ ir atšaukite prenumeratą bet kada.",
    noCommitment: "Jokių ilgalaikių įsipareigojimų",
    noCommitmentText: (fromTo: string) =>
      `Norint pradėti, reikia kortelės. Ilgalaikio įsipareigojimo nėra: prenumerata pratęsiama ${fromTo}, kol ją atšauksite.`,
  },
} satisfies Translation<typeof en>;
