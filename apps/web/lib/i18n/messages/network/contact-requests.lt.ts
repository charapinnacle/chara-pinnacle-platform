import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests";

export default {
  title: "Kontakto užklausos",
  received: (date: string) => `Gauta <time>${date}</time>`,
  invitesToApply: (title: string) => `Kviečia jus teikti paraišką į darbo skelbimą <link>${title}</link>`,
  report: "Pranešti apie šią užklausą",
  reportFrom: (organization: string) => ` (įmonė ${organization})`,
  descriptionFull:
    "Įmonės, radusios jūsų kortelę darbuotojų paieškoje, prašo leidimo su jumis susisiekti. Rodote visą savo profilį, todėl jos mato jūsų vardą ir dokumentus, bet ne kontaktinius duomenis.",
  descriptionCard:
    "Įmonės, radusios jūsų kortelę darbuotojų paieškoje, prašo leidimo su jumis susisiekti. Jos nemato jūsų vardo ir kontaktinių duomenų, nebent priimate užklausą.",
  emptyTitle: "Kontakto užklausų nėra",
  emptyDescription: "Kai įmonė, radusi jūsų kortelę darbuotojų paieškoje, paprašys su jumis susisiekti, užklausa atsiras čia.",
  seeCard: "Peržiūrėti savo kortelę darbuotojų paieškoje",
  waitingHeading: "Laukia jūsų atsakymo",
  noneWaiting: "Jūsų atsakymo nelaukia nė viena užklausa.",
  acceptingFull: (organization: string) =>
    `Priėmus užklausą, prasidės pokalbis su įmone ${organization}. Jūsų kontaktiniai duomenys liks privatūs.`,
  acceptingCard: (organization: string) =>
    `Priėmus užklausą, jūsų vardas ir pavardė bus atskleisti tik įmonei ${organization} ir prasidės pokalbis. Jūsų dokumentai liks privatūs, kol nepateiksite paraiškos ar jais nepasidalysite.`,
  answerBy: (date: string) => `Atsakykite iki <time>${date}</time>.`,
  earlierHeading: "Ankstesnės užklausos",
  openConversationWithCompany: (organization: string) => `Atidaryti pokalbį su įmone ${organization}`,
  orgDescription:
    "Užklausos, kurias jūsų organizacija išsiuntė darbuotojams per darbuotojų paiešką. Darbuotojo vardas rodomas tik jam priėmus užklausą.",
  workerGone: "Darbuotojas nebematomas",
  sent: (date: string) => `Išsiųsta <time>${date}</time>`,
  sentByYou: (date: string) => `Jūs išsiuntėte <time>${date}</time>`,
  vacancy: (title: string) => `Darbo skelbimas: ${title}`,
  hiddenTitle: "Paslėpta moderuojant.",
  hiddenBody: "Darbuotojas šios užklausos nebemato ir negali į ją atsakyti.",
  appeal: "Peržiūrėti priežastis ir kaip pateikti apskundimą",
  closesOn: (date: string) => `Užklausa bus uždaryta <time>${date}</time>.`,
  openConversationWithWorker: (worker: string) => `Atidaryti pokalbį: ${worker}`,
  filterLabel: "Filtruoti pagal būseną",
  filters: { all: "Visos", pending: "Laukiama", accepted: "Priimta", declined: "Atmesta", expired: "Neatsakyta", withdrawn: "Atsiimta" },
  emptyFiltered: "Kontakto užklausų su šia būsena nėra",
  emptyOrgTitle: "Kontakto užklausų dar nėra",
  emptyOrgDescription:
    "Siųskite kontakto užklausą iš darbuotojo kortelės darbuotojų paieškoje. Darbuotojas nuspręs, ar pasidalyti su jumis savo vardu ir pavarde.",
  findWorkers: "Rasti darbuotojų",
  older: "Rodyti senesnes užklausas",
  newest: "Grįžti prie naujausių",
} satisfies Translation<typeof en>;
