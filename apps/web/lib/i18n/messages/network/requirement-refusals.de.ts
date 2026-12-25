import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-refusals";

export default {
  requirement: {
    releaseOff: "Personalbedarfe können derzeit nicht geändert werden.",
    suspended: "Diese Organisation ist gesperrt, daher können ihre Personalbedarfe nicht geändert werden.",
    notAllowed: "Sie dürfen für dieses Unternehmen keinen Personalbedarf erstellen oder bearbeiten.",
    notFound: "Dieser Personalbedarf wurde nicht gefunden.",
    final: "Dieser Personalbedarf ist geschlossen oder besetzt und kann nicht mehr geändert werden.",
    stale: "Dieser Bedarf wurde von jemand anderem geändert, laden Sie die Seite neu.",
    tooManyChanges: "Heute wurden zu viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
    hidden:
      "Dieser Personalbedarf wurde von der Moderation ausgeblendet und kann nicht geändert werden. Die Gründe und wie Sie Widerspruch einlegen, sehen Sie beim Bedarf.",
  },
  fields: {
    checkValue: "Prüfen Sie diesen Wert.",
    startDateRange: "Wählen Sie ein Startdatum zwischen heute und in 3 Jahren.",
    occupationsRange: "Fügen Sie 1 bis 10 verschiedene Berufe hinzu, jeweils mit einer ganzen Zahl von Arbeitskräften.",
    quantitiesTotal: "Die Anzahlen müssen zusammen die Zahl der Arbeitskräfte ergeben.",
    destinationsRange: "Fügen Sie bis zu 9 weitere Zielländer aus der Liste hinzu.",
    salaryOrder: "Das Mindestgehalt darf nicht höher als das Höchstgehalt sein.",
    salaryTerms: "Wählen Sie eine Währung und einen Gehaltszeitraum, wenn Sie ein Gehalt angeben.",
    selectCountry: "Wählen Sie ein Land aus der Liste.",
    selectIndustry: "Wählen Sie eine Branche aus der Liste.",
    selectCurrency: "Wählen Sie eine Währung aus der Liste.",
    selectEachOccupation: "Wählen Sie jeden Beruf aus der Liste.",
    wholeNumberEach: "Geben Sie für jeden Beruf eine ganze Zahl von Arbeitskräften ein.",
    selectEachDestination: "Wählen Sie jedes Zielland aus der Liste.",
  },
  lifecycle: {
    notPossible: "Diese Änderung ist im aktuellen Status des Bedarfs nicht möglich. Laden Sie die Seite neu.",
    closesOnPassed: "Das Enddatum ist verstrichen. Verlängern Sie den Bedarf, bevor Sie ihn wieder öffnen.",
    extensionLimit: "Dieser Bedarf kann nicht weiter verlängert werden.",
    startDatePassed: "Das Startdatum ist verstrichen. Bearbeiten Sie den Bedarf und wählen Sie ein neues Startdatum, bevor Sie ihn veröffentlichen.",
    quantities: "Die Anzahlen ergeben nicht mehr die Zahl der Arbeitskräfte. Bearbeiten Sie den Bedarf, bevor Sie ihn veröffentlichen.",
  },
  vacancies: {
    notOpen: "Stellen können nur aus einem offenen Bedarf erstellt werden. Laden Sie die Seite neu.",
  },
} satisfies Translation<typeof en>;
