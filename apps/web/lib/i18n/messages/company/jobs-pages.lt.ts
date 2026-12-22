import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-pages";

export default {
  vacancies: "Darbo skelbimai",
  vacancy: "Darbo skelbimas",
  newVacancy: "Naujas darbo skelbimas",
  editVacancy: "Redaguoti darbo skelbimą",
  preview: "Peržiūra",
  edit: "Redaguoti",
  createVacancy: "Sukurti darbo skelbimą",
  noStatus: {
    draft: "Darbo skelbimų juodraščių nėra",
    open: "Aktyvių darbo skelbimų nėra",
    paused: "Pristabdytų darbo skelbimų nėra",
    closed: "Uždarytų darbo skelbimų nėra",
    filled: "Užimtų darbo skelbimų nėra",
  },
  showAll: "Rodyti visus darbo skelbimus",
  noneYet: "Darbo skelbimų dar nėra",
  noneYetManager: "Sukurkite pirmąjį darbo skelbimą kaip juodraštį ir peržiūrėkite jį prieš paskelbdami.",
  noneYetMember: "Jūsų įmonės darbo skelbimus kuria savininkas arba administratorius.",
  howToAppeal: "Kaip apskųsti",
  showMore: "Rodyti daugiau darbo skelbimų",
  backToNewest: "Grįžti prie naujausių darbo skelbimų",
  hidden: "Mūsų moderatoriai paslėpė šį darbo skelbimą, todėl jis neviešas. Savininkui ir administratoriams priežastys išsiųstos el. paštu.",
  appealRoute: "Norėdami apskųsti, vadovaukitės puslapiu <link>Skundų ir ginčų nagrinėjimo tvarka</link>.",
  seeDecision: "Peržiūrėti sprendimą ir jį apskųsti",
  editTheVacancy: "Redaguoti darbo skelbimą",
  applicants: "Kandidatai",
  previewAsCandidates: "Peržiūrėti taip, kaip mato kandidatai",
  editDescription: (title: string, status: string) => `${title}. Būsena: ${status}. Išsaugojus būsena nesikeičia.`,
  editDescriptionPublic: (title: string, status: string) =>
    `${title}. Būsena: ${status}. Išsaugojus būsena nesikeičia, o viešame puslapyje pakeitimai matomi iš karto.`,
  filledFinal: "Šis darbo skelbimas užimtas. Užimtas darbo skelbimas yra galutinis, todėl jo nebegalima keisti.",
  hiddenEdit:
    "Mūsų moderatoriai paslėpė šį darbo skelbimą. Išsaugojus pakeitimus jis vėl netampa viešas; norėdami apskųsti, vadovaukitės puslapiu <link>Skundų ir ginčų nagrinėjimo tvarka</link>.",
  hiddenEditDecision:
    "Mūsų moderatoriai paslėpė šį darbo skelbimą. Išsaugojus pakeitimus jis vėl netampa viešas; norėdami apskųsti, <link>peržiūrėkite sprendimą ir jį apskųskite</link>.",
  cancelBack: "Atšaukti ir grįžti į darbo skelbimą",
  goBack: "Grįžti į darbo skelbimą",
  previewNotPublic: "Peržiūra - neviešas",
  newDescription: (name: string) => `${name}. Darbo skelbimas išsaugomas kaip juodraštis ir nėra viešas.`,
} satisfies Translation<typeof en>;
