import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./direct-hiring-rules";

export default {
  title: "Tiesioginio įdarbinimo taisyklės",
  intro:
    "Pagal kilmės šalį ir, jei reikia, pagal paskirties šalį nustatoma, ar darbdaviai gali samdyti darbuotojus tiesiogiai, ar jiems reikia licencijuoto partnerio, ar tiesiogiai samdyti negalima. Kilmės šalis – tai šalis, kurioje darbuotojas gyvena dabar. Šalyje be taisyklės tiesioginis įdarbinimas leidžiamas su bendruoju platformos nustatymų pranešimu. Taisykles nustatykite tik po teisinės peržiūros; partnerių kanalai lieka prieinami, kad ir kokia būtų taisyklė.",
  rules: {
    allowed: "Tiesioginis įdarbinimas leidžiamas",
    licensed_partner_required: "Būtinas licencijuotas partneris",
    blocked: "Tiesioginis įdarbinimas draudžiamas",
  },
  allDestinations: "Visos paskirties šalys",
  list: {
    title: "Taisyklės",
    description:
      "Viena taisyklė kiekvienai kilmės ir paskirties šalių porai. Taisyklė vienai paskirties šaliai taikoma pirmiau nei tos pačios kilmės šalies taisyklė visoms paskirties šalims.",
    empty: "Taisyklių dar nėra, tiesioginis įdarbinimas leidžiamas su bendruoju pranešimu",
    columns: ["Šalys", "Taisyklė", "Pranešimas", "Teisinė išvada", "Paskutinis pakeitimas", "Veiksmai"],
    toDestination: (destination: string) => `Paskirtis: ${destination}`,
    changedToday: "Paskutinį kartą keista šiandien",
    changedDaysAgo: (days: number) =>
      `Paskutinį kartą keista prieš ${formatCount(days, "lt")} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
    by: (name: string) => `, keitė ${name}`,
    reviewDue: "Reikia peržiūrėti",
  },
  dialog: {
    failure: "Taisyklė neišsaugota",
    edit: (pair: string) => `Redaguoti<sr> taisyklę: ${pair}</sr>`,
    editTitle: (pair: string) => `Redaguoti taisyklę: ${pair}`,
    add: "Pridėti taisyklę",
    addTitle: "Nauja taisyklė",
    intro:
      "Taisyklę nustatykite tik po teisinės peržiūros. Pranešimas rodomas darbdaviams ir darbuotojams; teisinės išvados nuorodą mato tik administratoriai. Tai nėra teisinė konsultacija niekam.",
    sourceCountry: "Kilmės šalis",
    destination: "Paskirtis",
    destinationCountry: "Paskirties šalis",
    sourceHint: "Šalis, kurioje darbuotojas gyvena dabar, niekada ne pilietybė.",
    chooseCountry: "Pasirinkite šalį",
    noCountry: "Atitinkančių šalių nėra",
    destinationHint: "Palikite „Visos paskirties šalys“, jei taisyklė taikoma visoms darbo šalims.",
    rule: "Taisyklė",
    chooseRule: "Pasirinkite taisyklę",
    notice: "Pranešimas",
    noticeHint: (min: number, max: number) =>
      `Rodomas ten, kur taikoma taisyklė. Nuo ${min} iki ${formatCount(max, "lt")} simbolių, viena pastraipa.`,
    reference: "Teisinės išvados nuoroda",
    referenceHint: (max: number) => `Privaloma. Išvada, kuria grindžiama ši taisyklė, nuo 1 iki ${max} simbolių.`,
    save: "Išsaugoti taisyklę",
    saved: "Taisyklė išsaugota",
  },
  remove: {
    button: (pair: string) => `Ištrinti<sr> taisyklę: ${pair}</sr>`,
    title: (pair: string) => `Ištrinti taisyklę: ${pair}`,
    failure: "Taisyklė neištrinta",
    done: "Taisyklė ištrinta",
    submit: "Ištrinti taisyklę",
    consequencePair: (source: string, destination: string) =>
      `Kilmės šalis: ${source}. Paskirties šalis: ${destination}. Ištrynus šią taisyklę, bus taikoma kilmės šalies taisyklė visoms paskirties šalims, o jei jos nėra – numatytoji tvarka: tiesioginis įdarbinimas leidžiamas su bendruoju pranešimu.`,
    consequenceSource: (source: string) =>
      `Kilmės šalis: ${source}. Vėl bus taikoma numatytoji tvarka: tiesioginis įdarbinimas leidžiamas su bendruoju pranešimu, išskyrus paskirties šalis, kurioms lieka atskira taisyklė.`,
  },
  history: {
    title: "Pakeitimai",
    description: "Paskutiniai 50 pakeitimų, naujausi pirmi, su administratoriumi ir priežastimi.",
    empty: "Pakeitimų neužregistruota",
    caption: "Tiesioginio įdarbinimo taisyklių pakeitimai, naujausi pirmi",
    columns: ["Laikas", "Administratorius", "Pakeitimas", "Priežastis"],
    formerAdministrator: "Buvęs administratorius",
    noneRecorded: "Neužregistruota",
    pair: (source: string, destination: string) => `${source} → ${destination}`,
    allDestinations: "visos paskirties šalys",
    added: (pair: string, rule: string) => `Pridėta ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `Ištrinta ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `Pakeista ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `taisyklė ${from} → ${to}`,
    noticeChange: "pranešimas",
    opinionChange: (from: string, to: string) => `teisinė išvada ${from} → ${to}`,
    separator: "; ",
    changedARule: "Pakeista taisyklė",
  },
} satisfies Translation<typeof en>;
