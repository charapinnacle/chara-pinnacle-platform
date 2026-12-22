import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-pages";

export default {
  requirements: "Darbo jėgos poreikiai",
  requirement: "Darbo jėgos poreikis",
  postRequirement: "Pateikti darbo jėgos poreikį",
  editRequirement: "Redaguoti darbo jėgos poreikį",
  listDescription: (name: string) => `${name}. Aprašykite darbuotojų grupės poreikį vieną kartą; kandidatai į jį neteikia paraiškų.`,
  emptyTitle: "Darbo jėgos poreikių dar nėra",
  emptyCreate: "Pateikite darbuotojų grupės poreikį. Jis išsaugomas kaip juodraštis, ir partneriai jo nemato.",
  emptyMember: "Jūsų įmonės darbo jėgos poreikius pateikia savininkas arba administratorius.",
  created: (date: string) => `Sukurta ${date}`,
  editTitle: (title: string) => `Redaguoti<sr>: ${title}</sr>`,
  showMore: "Rodyti daugiau darbo jėgos poreikių",
  backToNewest: "Atgal į naujausius darbo jėgos poreikius",
  newDescription: (name: string) => `${name}. Poreikis išsaugomas kaip juodraštis, ir partneriai jo nemato.`,
  moderationEffect: "Jo nėra darbo užsakymų biržoje, o partneriai negali į jį atsakyti ar pateikti kandidatų",
  changeHistory: "Pakeitimų istorija",
  historyIntro:
    "Kiekvienas išsaugotas pakeitimas nuo paskelbimo su ankstesnėmis ir naujomis reikšmėmis. Jūsų pakviesti partneriai informuojami, kas pasikeitė.",
  historyEmpty: "Nuo paskelbimo pakeitimų nebuvo.",
  editDescription: (title: string) => `${title}. Išsaugojus būsena nesikeičia.`,
  editDescriptionNotify: (title: string) =>
    `${title}. Išsaugojus būsena nesikeičia, o jūsų pakviesti partneriai informuojami, kurie laukai pasikeitė.`,
  editCrumb: "Redaguoti",
  hiddenNotice: "Šį darbo jėgos poreikį paslėpė moderatoriai, todėl jo keisti negalima.",
  seeReasons: "Peržiūrėkite priežastis ir kaip pateikti skundą",
  cancelBack: "Atšaukti ir grįžti į darbo jėgos poreikį",
  goBack: "Grįžti į darbo jėgos poreikį",
  findPartners: "Rasti partnerių šiam poreikiui",
  findPartnersCrumb: "Rasti partnerių",
  partnersLead: (countries: string) =>
    `Sąraše esantys partneriai, aptarnaujantys bent vieną paskirties šalį ir nurodantys bent vieną šio poreikio profesiją. Paskirties šalys: ${countries}. Jie išrikiuoti pagal atitinkamų kriterijų skaičių, paskui pagal tai, kaip neseniai atnaujino profilį.`,
  notTold: "Partneriams nepranešama, kad jie buvo pasiūlyti.",
  howOrdered: "Kaip išrikiuojami pasiūlymai",
  notSuggested: "Partneriai siūlomi poreikiams, kuriems reikia partnerių ir kurie nėra uždaryti ar patenkinti.",
  backToRequirement: "Atgal į poreikį",
  tooManySearches: "Per daug paieškų. Palaukite minutę ir bandykite dar kartą.",
  draftPreview: "Šis poreikis yra juodraštis. Šie pasiūlymai yra tik peržiūra; paskelbkite poreikį, kad galėtumėte dirbti su partneriais.",
} satisfies Translation<typeof en>;
