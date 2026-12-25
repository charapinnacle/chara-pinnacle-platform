import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-validation";

export default {
  wholeNumber: (min: number, max: number) => `Geben Sie eine ganze Zahl von ${formatCount(min, "de")} bis ${formatCount(max, "de")} ein.`,
  titleTooLong: (max: number) => `Der Titel darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
  cityTooLong: (max: number) => `Stadt oder Region darf höchstens ${formatCount(max, "de")} Zeichen haben.`,
  skillsTooLong: (max: number) => `Die Fähigkeiten dürfen höchstens ${formatCount(max, "de")} Zeichen haben.`,
  selectOccupation: "Wählen Sie einen Beruf aus der Liste.",
  enterQuantity: "Geben Sie an, wie viele Arbeitskräfte dieses Berufs Sie benötigen.",
  selectCountry: "Wählen Sie ein Land aus der Liste.",
  enterWorkers: "Geben Sie die Anzahl der Arbeitskräfte ein.",
  enterCity: "Geben Sie die Stadt oder Region ein.",
  selectIndustry: "Wählen Sie eine Branche aus der Liste.",
  destinationsMax: (max: number) => `Fügen Sie höchstens ${max} ${plural("de", max, { one: "weiteres Zielland", other: "weitere Zielländer" })} hinzu.`,
  occupationsMin: "Fügen Sie mindestens einen Beruf hinzu.",
  occupationsMax: (max: number) => `Fügen Sie höchstens ${max} ${plural("de", max, { one: "Beruf", other: "Berufe" })} hinzu.`,
  enterStartDate: "Geben Sie das Startdatum ein.",
  validDate: "Wählen Sie ein gültiges Datum.",
  startInPast: "Das Startdatum darf nicht in der Vergangenheit liegen.",
  startTooLate: "Wählen Sie ein Startdatum innerhalb der nächsten 3 Jahre.",
  selectEmploymentType: "Wählen Sie eine Beschäftigungsart.",
  selectCurrency: "Wählen Sie eine Währung aus der Liste.",
  selectPayPeriod: "Wählen Sie einen Gehaltszeitraum.",
  selectRecruitmentPreference: "Wählen Sie, welche Bewerber Sie suchen.",
  choosePartnerNeed: "Wählen Sie, ob Sie Personalpartner benötigen.",
  duplicateDestination: "Dieses Land ist bereits ein Zielland.",
  duplicateOccupation: "Dieser Beruf ist bereits aufgeführt.",
  quantitiesSum: (total: number) => `Die Anzahlen müssen zusammen ${formatCount(total, "de")} ergeben.`,
  prohibitedCriterion: "Ein Bedarf darf nicht nach Geschlecht, Alter, Staatsangehörigkeit oder anderen persönlichen Merkmalen fragen.",
} satisfies Translation<typeof en>;
