import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-decisions";

export default {
  verbs: { shortlisted: "Zařadit do užšího výběru", selected: "Vybrat", declined: "Odmítnout" },
  verbWithPartner: {
    shortlisted: (partner: string) => `Zařadit partnera ${partner} do užšího výběru`,
    selected: (partner: string) => `Vybrat partnera ${partner}`,
    declined: (partner: string) => `Odmítnout partnera ${partner}`,
  },
  titles: {
    shortlisted: (partner: string) => `Zařadit partnera ${partner} do užšího výběru?`,
    selected: (partner: string) => `Vybrat partnera ${partner}?`,
    declined: (partner: string) => `Odmítnout nabídku partnera ${partner}?`,
  },
  done: { shortlisted: "Nabídka zařazena do užšího výběru", selected: "Partner vybrán", declined: "Nabídka odmítnuta" },
  confirm: {
    shortlisted: (partner: string) =>
      `Partner ${partner} se dozví, že jste ho zařadili do užšího výběru, a uvidí název vaší společnosti. Později ho můžete vybrat nebo odmítnout.`,
    selected: (partner: string) =>
      `Partner ${partner} se dozví, že jste ho vybrali, a pak bude moci předkládat kandidáty pro tento požadavek. Výběr je konečný.`,
    declined: (partner: string) => `Partner ${partner} se dozví, že jste jeho nabídku odmítli. Odmítnutí je konečné.`,
  },
  notAPartyAgreement: `${BRAND_NAME} není stranou vaší dohody ani žádné platby s tímto partnerem.`,
  allowSubmissions: "Povolit předkládání kandidátů",
  closeSubmissions: "Uzavřít předkládání kandidátů",
  allowSubmissionsFrom: (partner: string) => `Povolit předkládání kandidátů partnerovi ${partner}`,
  closeSubmissionsFor: (partner: string) => `Uzavřít předkládání kandidátů partnerovi ${partner}`,
  submissionsAllowed: "Předkládání kandidátů povoleno",
  submissionsClosed: "Předkládání kandidátů uzavřeno",
  submissionsNotChanged: "Předkládání kandidátů se nezměnilo",
  decisionNotSaved: "Rozhodnutí se neuložilo",
  noteLabel: "Poznámka pro partnera",
  noteDescription: (count: string) => `Nepovinné. Tuto poznámku uvidí jen partner. ${count}.`,
  cancel: "Zrušit",
  withdraw: "Stáhnout nabídku",
  withdrawTitle: "Stáhnout tuto nabídku?",
  withdrawText:
    "Zaměstnavatel uvidí, že jste ji stáhli. Je to konečné: nabídka se stále započítává do nabídek tohoto měsíce a vaše společnost už na tuto náborovou zakázku nemůže znovu podat nabídku.",
  reasonLabel: "Důvod (nepovinné)",
  reasonDescription: (count: string) => `Důvod si přečte zaměstnavatel. ${count}.`,
  notWithdrawn: "Nabídka nebyla stažena",
  withdrawn: "Nabídka stažena",
  toleranceHeading: "Kolik pracovníků mohou partneři nabídnout",
  toleranceText: (maximum: number) =>
    `Partneři teď mohou nabídnout nejvýše ${formatCount(maximum, "cs")} ${plural("cs", maximum, { one: "pracovníka", few: "pracovníky", many: "pracovníka", other: "pracovníků" })}. Povolte o několik procent víc, než potřebujete, pokud partner může nabídnout další pracovníky jako náhradu za ty, kteří odstoupí.`,
  toleranceLabel: "Procenta nad potřebný počet pracovníků",
  toleranceDescription: "Celé číslo od 0 do 100.",
  saveTolerance: "Uložit toleranci",
  toleranceNotSaved: "Tolerance se neuložila",
  toleranceSaved: "Tolerance uložena",
  nothingChanged: "Nic se nezměnilo",
  eligibilityNotChecked: "Nepodařilo se ověřit, zda vaše společnost může podat nabídku",
} satisfies Translation<typeof en>;
