import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-status";

export default {
  failure: "Poreikis nepakeistas",
  heading: "Būsenos veiksmai",
  buttons: { publish: "Paskelbti", reopen: "Vėl atidaryti", pause: "Pristabdyti", close: "Uždaryti", fill: "Pažymėti kaip patenkintą" },
  extendBy: (days: number) =>
    `Pratęsti ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
  done: {
    reopened: "Poreikis vėl atviras",
    paused: "Poreikis pristabdytas",
    extended: "Uždarymo data perkelta",
    filled: "Poreikis pažymėtas kaip patenkintas",
    published: "Poreikis paskelbtas",
    closed: "Poreikis uždarytas",
  },
  notOpened: "Šis poreikis neatidarytas.",
  notOpenedMakeRoom: "Šis poreikis neatidarytas. Pristabdykite arba uždarykite atvirą poreikį, kad atsilaisvintų vietos.",
  notOpenedFeature: "Šis poreikis neatidarytas. Redaguokite jį palikdami vieną paskirties šalį arba <link>pasirinkite aukštesnį planą</link>.",
  cancel: "Atšaukti",
  publishTitle: "Paskelbti šį poreikį",
  closeTitle: "Uždaryti šį poreikį",
  fillTitle: "Pažymėti šį poreikį kaip patenkintą?",
  fillBody: "Tai galutinis veiksmas. Patenkinto poreikio nebegalima vėl atidaryti ar keisti, o partneriai nebegali į jį atsakyti.",
  publishFailure: "Poreikis nepaskelbtas",
  whoCanSeeIt: "Kas gali jį matyti?",
  visibility: { private: "Tik mano pakviesti partneriai", job_order_marketplace: "Darbo užsakymų birža" },
  visibilityDescriptions: {
    private: "Jį mato tik jūsų pakviestos įdarbinimo agentūros ir laikinojo įdarbinimo įmonės.",
    job_order_marketplace: "Sąraše esantys partneriai, aptarnaujantys šią šalį ir profesijas, mato jį kaip darbo užsakymą ir gali atsakyti.",
  },
  showIdentity: "Rodyti mūsų įmonės pavadinimą",
  showIdentityMeta: "Išjungta: partneriai mato tik jūsų sektorių ir šalį, kol jų nepakviečiate ar neįtraukiate į trumpąjį sąrašą.",
  closesOn: (date: string, days: number) => `Paskelbtas šiandien, jis bus uždarytas ${date}, nebent jį pratęsite (kiekvieną kartą ${days} d.).`,
  publishSubmit: "Paskelbti poreikį",
  closeFailure: "Poreikis neuždarytas",
  closeBody: "Uždaryto poreikio nebegalima vėl atidaryti. Partneriai nebegali atsakyti, o tai, ką jie atsiuntė, lieka matoma.",
  closeLegend: "Kodėl jį uždarote?",
  reasons: {
    filled: { label: "Patenkintas", description: "Radote darbuotojų. Tai galutinis veiksmas." },
    cancelled: { label: "Atšauktas", description: "Darbuotojų jums nebereikia. Tai galutinis veiksmas." },
  },
  closeSubmit: "Uždaryti poreikį",
  chooseVisibility: "Pasirinkite, kas gali matyti šį poreikį.",
  chooseCloseReason: "Pasirinkite, kodėl uždarote šį poreikį.",
} satisfies Translation<typeof en>;
