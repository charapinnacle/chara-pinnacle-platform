import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-find-workers";

export default {
  willSee: "Įmonės matys",
  neverSee: "Įmonės niekada nematys",
  preview: "Jūsų kortelės peržiūra",
  visibilityFailed: "Jūsų kortelė darbuotojų paieškoje nepakeista",
  sectionsFailed: "Jūsų kortelės skiltys nepakeistos",
  fullProfileFailed: "Viso profilio nustatymas nepakeistas",
  sections: {
    training: { label: "Mokymai", description: "Kursai ir kvalifikacijos su mokymų teikėju ir metais." },
    employmentHistory: { label: "Darbo istorija", description: "Pareigos, šalys ir mėnesiai; niekada darbdavio pavadinimas." },
    industries: { label: "Pageidaujami sektoriai", description: "Kartu su pageidaujamomis užimtumo rūšimis." },
  },
  turnedOn: "Jūsų kortelė matoma darbuotojų paieškoje",
  staysOn: "Jūsų kortelė ir toliau matoma darbuotojų paieškoje",
  turnOffAnyTime: "Bet kada galite ją išjungti.",
  turnedOff: "Jūsų kortelė paslėpta iš darbuotojų paieškos",
  turnedOffDescription: "Įmonės jūsų nebesuras. Jūsų pokalbiai išlieka.",
  fullOn: "Įmonės dabar gali atidaryti visą jūsų profilį",
  fullOnDescription: "Kiekviena jį atidariusi įmonė rodoma jūsų prieigos žurnale.",
  fullOff: "Visas jūsų profilis vėl paslėptas",
  fullOffDescription: "Įmonės mato jūsų kortelę be jūsų vardo.",
  sectionsSaved: "Jūsų kortelės skiltys išsaugotos",
  showCard: "Rodyti mano kortelę darbuotojų paieškoje",
  notVisible: "Nematoma: įmonės negali jūsų rasti",
  hiddenByAccount: "Paslėpta, kol jūsų paskyra sustabdyta arba šalinama",
  visibleSince: (date: string) => `Matoma nuo ${date}`,
  visibleSinceToday: "Matoma nuo šiandien",
  unavailable: "Šiuo metu darbuotojų paieškos įjungti negalima.",
  confirmBy: (date: string) =>
    `Iki ${date} patvirtinkite, kad jūsų kortelė turi likti darbuotojų paieškoje. Jei neatsakysite, tą dieną ji bus paslėpta.`,
  keepVisible: "Palikti mano kortelę matomą",
  alsoShow: "Taip pat rodyti mano kortelėje",
  fullLabel: "Leisti įmonėms matyti visą mano profilį",
  fullOnState:
    "Įjungta: įmonės su mokamu planu gali atidaryti jūsų vardą, miestą, patirtį ir dokumentus. Kiekvienas atidarymas užfiksuojamas jūsų prieigos žurnale.",
  fullOffState: "Išjungta: įmonės mato jūsų kortelę be jūsų vardo ir dokumentų.",
  fullDialogTitle: "Leisti matyti visą jūsų profilį?",
  fullDialogWho:
    "Darbdaviai, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės su mokamu planu galės iš jūsų kortelės atidaryti visą jūsų profilį: vardą, miestą, antraštę, profesiją, patirtį, įgūdžius, kalbas, darbo istoriją su darbdavių pavadinimais, mokymus, leidimus dirbti ir jūsų įkeltą CV bei pažymėjimus.",
  fullDialogLog:
    "Kiekviena įmonė, kuri jį atidaro ar atsisiunčia dokumentą, rodoma jūsų prieigos žurnale. Tai galite išjungti bet kada, be to, tai išsijungia, kai paslepiate kortelę.",
  makeVisible: "Leisti matyti",
  showDialogTitle: "Rodyti jūsų kortelę darbuotojų paieškoje?",
  showDialogBody:
    "Darbdaviai ir įdarbinimo agentūros matys jūsų kortelę be jūsų vardo, nuotraukos, kontaktinių duomenų ir dokumentų. Ją galite išjungti bet kada, o kartą per metus paklausime, ar ji turi likti.",
  consentWording: "Sutikimo tekstas",
  documentVersion: (title: string, version: number) => `${title}, ${version} versija`,
  draft: "Juodraštis",
  confirm: "Patvirtinti",
} satisfies Translation<typeof en>;
