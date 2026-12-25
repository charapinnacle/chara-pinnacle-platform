import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./request-workers";

export default {
  title: "Arbeitskräfte anfragen",
  lead: "Arbeitgeber fragen bei einem Zeitarbeitsunternehmen mit einer einzigen Anfrage nach Arbeitskräften: Beruf, Anzahl, Ort und Beginn. Das Zeitarbeitsunternehmen antwortet in einer Unterhaltung auf der Plattform.",
  howHeading: "So funktioniert eine Anfrage",
  steps: [
    "Öffnen Sie das Profil eines Zeitarbeitsunternehmens oder eines Personalvermittlers, der auch Arbeitnehmerüberlassung anbietet.",
    "Wählen Sie „Arbeitskräfte anfragen“ und geben Sie Beruf, Anzahl der Arbeitskräfte, Land und Stadt sowie das Startdatum an.",
    "Die Plattform speichert einen privaten Entwurf des Bedarfs und lädt das Unternehmen dazu ein. Sie vervollständigen und veröffentlichen ihn, wenn er fertig ist.",
    "Das Unternehmen antwortet in der Unterhaltung und reicht sein Angebot ein, sobald der Bedarf veröffentlicht ist.",
  ],
  who: "Inhaber und Administratoren eines Arbeitgebers mit kostenpflichtigem Tarif senden Anfragen. Jede Anfrage zählt als eine Nachricht des Tarifs.",
  findStaffing: "Zeitarbeitspartner finden",
  fairHeading: "Faire Personalgewinnung",
  fair: "Arbeitskräfte zahlen nie Vermittlungsgebühren oder damit verbundene Kosten. Die Zeitarbeitsunternehmen auf der Plattform haben sich dazu verpflichtet, und Anfragen fragen nie nach Geschlecht, Alter, Staatsangehörigkeit oder anderen persönlichen Merkmalen.",
} satisfies Translation<typeof en>;
