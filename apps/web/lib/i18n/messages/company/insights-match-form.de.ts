import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./insights-match-form";

export default {
  ariaLabel: "Was Sie brauchen",
  failureTitle: "Es konnten keine Treffer gefunden werden",
  destination: "Zielland",
  chooseCountry: "Land auswählen",
  industry: "Branche",
  chooseIndustry: "Branche auswählen",
  occupation: "Beruf",
  searchOccupation: "Beruf suchen",
  noOccupation: "Kein passender Beruf",
  workers: "Anzahl der Arbeitskräfte",
  start: "Startdatum",
  recruitment: "Rekrutierungsart",
  chooseRecruitment: "Rekrutierungsart auswählen",
  submit: "Treffer finden",
  submitting: "Treffer werden gesucht...",
  notInPlan: "CHARA Match ist in jedem kostenpflichtigen Tarif für Arbeitgeber enthalten.",
  upgrade: "Tarif upgraden",
  askOwner: "Bitten Sie einen Inhaber oder Administrator Ihrer Organisation, einen Tarif auszuwählen.",
  tooManySearches: "Zu viele Suchen. Bitte warten Sie eine Minute und versuchen Sie es erneut.",
  errors: {
    selectCountry: "Wählen Sie ein Land aus der Liste.",
    selectIndustry: "Wählen Sie eine Branche aus der Liste.",
    selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
    enterWorkers: "Geben Sie die Anzahl der Arbeitskräfte ein.",
    workersRange: (max: number) => `Geben Sie eine ganze Zahl von 1 bis ${formatCount(max, "de")} ein.`,
    enterStart: "Geben Sie das Startdatum ein.",
    validDate: "Wählen Sie ein gültiges Datum.",
    startInPast: "Das Startdatum darf nicht in der Vergangenheit liegen.",
    startTooLate: "Wählen Sie ein Startdatum innerhalb der nächsten 3 Jahre.",
    selectRecruitment: "Wählen Sie eine Rekrutierungsart.",
    checkValue: "Prüfen Sie diesen Wert und versuchen Sie es erneut.",
  },
} satisfies Translation<typeof en>;
