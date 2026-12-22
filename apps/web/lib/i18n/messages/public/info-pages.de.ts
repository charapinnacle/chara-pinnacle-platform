import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./info-pages";

const B = BRAND_NAME;

export default {
  about: {
    title: `Über ${B}`,
    lead: "Wir bauen das globale Arbeitskräftenetzwerk auf",
    whoConnectsHeading: `Wen ${B} verbindet`,
    whoConnects: `${B} verbindet Arbeitskräfte und Arbeitgeber. Die Plattform ermöglicht es ihnen, einander zu finden, strukturierte Profile anzulegen, Chancen zu entdecken und berufliche Kontakte zu knüpfen. Personalvermittler und Zeitarbeitsunternehmen folgen in einer späteren Phase.`,
    howWeWorkHeading: "Wie wir arbeiten",
    howWeWork: "Privatsphäre ist der Standard, Stellen werden für alle nach denselben Regeln gelistet, und die Regeln der Plattform sind öffentlich.",
    whoIsBehindHeading: `Wer hinter ${B} steht`,
    whoIsBehind: `Die Angaben zum Unternehmen, das ${B} betreibt, finden Sie im <imprint>Impressum</imprint>. Kontaktmöglichkeiten finden Sie unter <contact>Kontakt</contact>.`,
  },
  contact: {
    title: "Kontakt",
    lead: "Schreiben Sie uns oder den Ansprechpartnern für Fragen zu Ihren Daten.",
    detailsHeading: "Kontaktdaten",
    complaintsHeading: "Beschwerden",
    complain:
      "Um sich über eine Stelle, ein Konto, eine Zahlung oder eine Entscheidung zu beschweren, <link>reichen Sie eine Beschwerde</link> über Ihr Konto ein und fügen Sie Ihre Nachweise bei. Ohne Konto schreiben Sie an die oben genannte Adresse.",
    process: (document: string) => `Wie wir mit Beschwerden umgehen, regelt das Dokument <link>${document}</link>.`,
  },
  imprint: {
    title: "Impressum",
    lead: "Angaben zum Unternehmen, das diese Website betreibt.",
    legalEntity: "Rechtsträger",
  },
  trustSafety: {
    title: "Vertrauen und Sicherheit",
    lead: `Worauf Sie sich verlassen können, wenn Sie ${B} als Arbeitskraft oder als Arbeitgeber nutzen.`,
    payingHeading: "Vertrauen ist nicht käuflich",
    paying:
      "Ein bezahlter Tarif macht eine Organisation weder verifiziert, noch bringt er ihre Stellen in den Suchergebnissen nach oben. Jede offene Stelle wird nach denselben Regeln gelistet, egal welchen Tarif der Arbeitgeber hat.",
    documentsHeading: "Ihre Dokumente bleiben privat",
    documents: `Die Dokumente, die Sie hochladen, sind standardmäßig privat. Ein Arbeitgeber sieht ein Dokument nur, wenn Sie es mit Ihrer Bewerbung teilen, und mit dem Zurückziehen der Bewerbung endet die Freigabe. Mitarbeitende von ${B} können Ihre Dokumente nicht öffnen.`,
    moderatedHeading: "Stellen werden moderiert",
    moderated: "Eine Stelle, die gegen unsere Regeln verstößt, kann auf den öffentlichen Seiten ausgeblendet werden. Der Arbeitgeber erfährt den Grund und kann Widerspruch einlegen.",
    reportingHeading: "Meldungen",
    reporting: `Wenn eine Stelle, ein Unternehmen oder eine Seite auf ${B} rechtswidrig oder irreführend ist oder gegen unsere Regeln verstößt, sagen Sie es uns. Sie brauchen kein Konto, und jede Meldung erhält eine Referenznummer.`,
    reportJob: "Stelle melden",
    reportCompany: "Unternehmen melden",
    reportProfile: "Profil melden",
    reportContent: "Inhalt melden",
    myReports: "Wenn Sie ein Konto haben, sehen Sie unter <link>Meine Meldungen</link>, was aus Ihren Meldungen geworden ist.",
    rulesHeading: "Regeln und Beschwerden",
    rules: "Die Regeln, die für alle gelten, und der Weg zu einer Beschwerde sind schriftlich festgehalten.",
    makeComplaint: "Beschwerde einreichen",
  },
} satisfies Translation<typeof en>;
