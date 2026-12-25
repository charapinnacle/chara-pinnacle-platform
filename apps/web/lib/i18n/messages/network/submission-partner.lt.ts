import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./submission-partner";

export default {
  title: "Kandidatų pateikimai",
  description: "Kandidatai, kuriuos jūsų įmonė paprašė pateikti darbdaviams, naujausi pirmiau. Kandidatas pateikiamas tik jam patvirtinus.",
  candidates: "Kandidatai",
  submitCandidate: "Pateikti kandidatą",
  cannotSubmitMore: "Jūsų įmonė šiuo metu negali pateikti daugiau kandidatų šiam poreikiui.",
  seeResponse: "Peržiūrėti savo atsakymą",
  newIntro:
    "Kandidatas gaus prašymą el. paštu ir savo darbuotojo paskyroje arba kvietimą ją susikurti. Darbdavys nieko negauna, kol kandidatas nepatvirtina ir nepasirenka, kuriuos dokumentus bendrinti.",
  usage: (used: number, limit: number) => `Šį mėnesį panaudota kandidatų pateikimų: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
  seeRequirementCandidates: "Peržiūrėti šio poreikio kandidatus",
  cannotSubmit:
    "Jūsų įmonė šiuo metu negali pateikti kandidatų šiam poreikiui: darbdavys turi atrinkti jūsų įmonę arba leisti jai teikti kandidatus, o poreikis turi būti atviras.",
  emptyTitle: "Dar nepateikta nė vieno kandidato",
  emptyCanSubmit: "Paprašykite kandidato leidimo pateikti jo kandidatūrą. Darbdavys kandidatą pamatys, kai šis patvirtins.",
  emptyCannotSubmit:
    "Kai darbdavys atrinks jūsų įmonę arba leis jai teikti kandidatus, galėsite prašyti kandidatų leidimo pateikti jų kandidatūras.",
  seeResponses: "Peržiūrėti savo atsakymus",
  cursorIgnored: "Šio puslapio nebėra, todėl rodomi naujausi kandidatai.",
  count: (count: number) =>
    `${formatCount(count, "lt")} ${plural("lt", count, { one: "kandidatas", few: "kandidatai", many: "kandidato", other: "kandidatų" })}`,
  newest: (count: number) => `Naujausi kandidatai: ${formatCount(count, "lt")}`,
  hidden: "Paslėpta moderavimo metu",
  hiddenEffect: "Darbdavys šio kandidato nebemato.",
  seeReasons: "Peržiūrėti priežastis ir kaip pateikti apeliaciją",
  yourNote: (note: string) => `Jūsų pastaba: ${note}`,
  stagesOf: (name: string) => `Etapai: ${name}`,
  stagesOfCandidate: "Kandidato etapai",
  showMore: "Rodyti daugiau kandidatų",
  firstPage: "Grįžti į pirmą puslapį",
  nextSteps: {
    awaiting_candidate: "Kandidatas dar neatsakė. Darbdavys nieko negauna, kol kandidatas nepatvirtina.",
    declined_by_candidate: "Kandidatas atsisakė. Su darbdaviu niekas nebuvo bendrinta.",
    expired: "Kandidatas neatsakė laiku. Su darbdaviu niekas nebuvo bendrinta.",
    submitted: "Kandidatas patvirtino. Darbdavys gali matyti profilį ir kandidato pasirinktus dokumentus.",
    viewed: "Darbdavys atidarė kandidato profilį.",
    shortlisted: "Darbdavys įtraukė kandidatą į trumpąjį sąrašą.",
    interview: "Darbdavys kalbasi su kandidatu.",
    offer: "Darbdavys teikia kandidatui pasiūlymą.",
    hired: "Darbdavys pažymėjo, kad kandidatas įdarbintas.",
    rejected: "Darbdavys kandidato neatrinko.",
    withdrawn: "Kandidatas atsiėmė kandidatūrą. Darbdavys nebegali atidaryti dokumentų.",
  },
  closedNextStep:
    "Jūsų įmonei šio poreikio kandidatų pateikimas uždarytas, todėl prašymas baigėsi kandidatui neatsakius. Su darbdaviu niekas nebuvo bendrinta.",
} satisfies Translation<typeof en>;
