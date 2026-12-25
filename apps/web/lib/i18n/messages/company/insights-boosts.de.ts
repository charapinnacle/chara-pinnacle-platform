import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-boosts";

export default {
  title: "Profil hervorheben",
  currentBoost: "Aktuelle Hervorhebung",
  boostedUntil: (date: string) => `Ihr Profil ist bis <time>${date}</time> hervorgehoben.`,
  paidUntil: (date: string) => `Ihre Hervorhebung ist bezahlt und läuft bis <time>${date}</time>.`,
  notBoosted: "Ihr Profil ist nicht hervorgehoben.",
  howItShows:
    "Ein hervorgehobenes Profil wird mit der Kennzeichnung „Hervorgehoben“ in einem eigenen Bereich über den Ergebnissen Ihres Verzeichnisses gezeigt, wenn es allen Filtern der Suche entspricht, höchstens drei Unternehmen gleichzeitig. Eine Zahlung ändert nie die Reihenfolge der Ergebnisse. <link>Wie Ergebnisse sortiert werden</link>",
  boosts: "Hervorhebungen",
  paymentsLater: "Hervorhebungen können gekauft werden, sobald Zahlungen eingerichtet sind.",
  membersCannotBuy: "Nur der Inhaber und die Administratoren Ihres Unternehmens können eine Hervorhebung kaufen.",
  startsAfterCurrent: "Eine jetzt gekaufte Hervorhebung beginnt, wenn die aktuelle endet.",
  days: (days: number) => plural("de", days, { one: `${days} Tag`, other: `${days} Tage` }),
  priceLine: (price: string, days: number) => `${price} für ${days} ${plural("de", days, { one: "Tag", other: "Tage" })}, zzgl. MwSt.`,
  vatNote: "Die MwSt. wird beim Bezahlen hinzugefügt. Eine Hervorhebung ist eine Einmalzahlung: Sie verlängert sich nicht und ändert Ihren Tarif nicht.",
  boostedLabel: "Hervorgehoben",
  boostedCompanies: "Hervorgehobene Unternehmen",
  railNote:
    "Bezahlte Platzierung. Hervorgehobene Unternehmen, die zu Ihrer Suche passen, erscheinen hier getrennt von den Ergebnissen; eine Zahlung ändert nie die Reihenfolge der Ergebnisse.",
  rankingBoostCopy:
    "Ein Personalvermittler oder Zeitarbeitsunternehmen kann für eine Hervorhebung seines Profils bezahlen. Bis zu drei hervorgehobene Unternehmen, die allen Filtern Ihrer Suche entsprechen, werden in einem eigenen Bereich über den Ergebnissen gezeigt, jeweils mit der Kennzeichnung „Hervorgehoben“; passen mehr, wechseln sie sich stündlich ab. Eine Hervorhebung ändert nie die Reihenfolge der Ergebnisse oder ob ein Unternehmen darin erscheint.",
  basedIn: (country: string) => `Sitz: ${country}`,
  marketsServed: (countries: string) => `Bediente Märkte: ${countries}`,
  recruitsFor: (countries: string) => `Rekrutiert für: ${countries}`,
  staffingTypes: (types: string) => `Überlassungsarten: ${types}`,
  occupations: (names: string) => `Berufe: ${names}`,
  failure: "Die Zahlung konnte nicht gestartet werden. Es wurde nichts berechnet. Versuchen Sie es erneut.",
  refusals: {
    notListed: "Ihr Unternehmen kann eine Hervorhebung kaufen, sobald sein Profil gelistet ist.",
    boostsOff: "Hervorhebungen können derzeit nicht gekauft werden.",
    notSoldOnline: "Diese Hervorhebung kann nicht online gekauft werden. Laden Sie die Seite neu, um die angebotenen Hervorhebungen zu sehen.",
    otherType: "Diese Hervorhebung ist für eine andere Art von Unternehmen.",
    suspended: "Diese Organisation ist gesperrt und kann daher keine Hervorhebung kaufen.",
  },
} satisfies Translation<typeof en>;
