import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner";

const B = BRAND_NAME;

const deDays = (days: number) => plural("de", days, { one: "einen Arbeitstag", other: `${days} Arbeitstage` });

export default {
  nextWhereYouServe: "Weiter: Wo Sie tätig sind",
  nextWhatYouOffer: "Weiter: Was Sie anbieten",
  notOpen: (name: string) =>
    `Dieser Schritt ist noch nicht freigeschaltet. ${name} ist gespeichert, und Ihr Unternehmen wird erst gelistet, wenn Sie die Einrichtung abgeschlossen haben und unser Team es geprüft hat. Kehren Sie auf diese Seite zurück, um fortzufahren.`,
  ownerChoosesOffer: (name: string) =>
    `Der Inhaber oder ein Administrator von ${name} wählt aus, was Sie anbieten. Kehren Sie auf diese Seite zurück, wenn das erledigt ist.`,
  ownerChoosesCountries: (name: string) =>
    `Der Inhaber oder ein Administrator von ${name} wählt die Länder aus, in denen Sie tätig sind. Kehren Sie auf diese Seite zurück, wenn das erledigt ist.`,
  companyDetails: {
    title: "Ihre Unternehmensdaten",
    description: "Diese Angaben prüft unser Team im Rahmen der Prüfung.",
    identifierHeading: "Unternehmenskennung",
    identifierKinds: { registration_number: "Handelsregisternummer", vat_number: "USt-IdNr.", other: "Andere Kennung der juristischen Person" },
    identifier: "Kennung",
    noIdentifier: "Es ist noch keine Handelsregisternummer oder USt-IdNr. hinterlegt.",
    locked: "Sie kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
    ownerCorrects: "Sie korrigieren sie hier.",
    otherCorrects: "Der Inhaber korrigiert sie auf dieser Seite.",
    backToReady: "Zurück zu „Fertig“",
  },
  whereYouServe: {
    title: "Wo Sie tätig sind",
    description: "Arbeitgeber und Personalaufträge erreichen Sie über diese Länder, nicht über Ihre Adresse. Wählen Sie sie aus der Liste.",
  },
  whatYouOffer: {
    title: "Was Sie anbieten",
    description:
      "Arbeitgeber, Personalaufträge und die Verzeichnisse finden Sie über die Berufe, für die Sie vermitteln oder Arbeitskräfte überlassen. Wählen Sie sie aus der Liste.",
  },
  commitments: {
    title: "Verpflichtungen",
    accepted: (name: string) =>
      `${name} hat die Verpflichtung „Arbeitgeber zahlt“ akzeptiert. Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen.`,
    outdated: (name: string) =>
      `Die Verpflichtung „Arbeitgeber zahlt“ hat sich geändert, seit ${name} sie akzeptiert hat. Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen, daher akzeptiert jeder Personalvermittler und jedes Zeitarbeitsunternehmen die aktuelle Version.`,
    open: `Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen. Jeder Personalvermittler und jedes Zeitarbeitsunternehmen verpflichtet sich dazu, bevor es gelistet wird.`,
    draft: "Entwurf - noch nicht von Rechtsberatern freigegeben. Die folgende Verpflichtung ist ein Entwurf; Sie akzeptieren die angezeigte Version.",
    continue: "Weiter",
    onlyOwner: (name: string) =>
      `Nur der Inhaber von ${name} kann die Verpflichtung akzeptieren. Bitten Sie ihn, sich anzumelden und sie zu akzeptieren, und kehren Sie dann auf diese Seite zurück.`,
  },
  security: {
    owner: (name: string) =>
      `Als Inhaber von ${name} verwalten Sie das Team, die Abrechnung, die Personalaufträge und die Kandidaten, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
    admin: (name: string) =>
      `Als Administrator von ${name} verwalten Sie das Team, die Abrechnung, die Personalaufträge und die Kandidaten, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
  },
  codeForWorkforce: "Geben Sie Ihren Bestätigungscode ein, um Ihre verfügbaren Arbeitskräfte hinzuzufügen",
  codeForLicences: "Geben Sie Ihren Bestätigungscode ein, um Ihre Lizenzen hinzuzufügen",
  reopen: {
    company: "Unternehmensdaten ändern",
    where_you_serve: "Ändern, wo Sie tätig sind",
    commitments: "Verpflichtung prüfen",
    licences: "Lizenzen aktualisieren",
  },
  ready: {
    title: "Reichen Sie Ihr Unternehmen zur Prüfung ein",
    againTitle: "Reichen Sie Ihr Unternehmen erneut ein",
    description: (name: string, days: number) =>
      `Unser Team prüft ${name}, bevor es in den Partnerverzeichnissen gelistet wird. Eine Prüfung dauert in der Regel ${deDays(days)}.`,
    infoRequested: {
      company:
        "Unser Team hat weitere Angaben zu Ihren Unternehmensdaten angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
      where_you_serve:
        "Unser Team hat weitere Angaben dazu angefordert, wo Sie tätig sind und was Sie anbieten. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
      commitments:
        "Unser Team hat weitere Angaben zur Verpflichtung „Arbeitgeber zahlt“ angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
      licences:
        "Unser Team hat weitere Angaben zu Ihren Lizenzen angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
      none: "Unser Team hat weitere Angaben zu Ihrem Unternehmen angefordert. Prüfen und aktualisieren Sie Ihre Angaben und reichen Sie Ihr Unternehmen dann erneut ein.",
    },
    messageFromTeam: "Nachricht von unserem Team",
    availabilityHeading: "Ihre verfügbaren Arbeitskräfte",
    availabilityText:
      "Die Arbeitskräfte, die Sie jetzt überlassen können, nach Beruf und Herkunftsland, zum Beispiel 40 Schweißer von den Philippinen. Arbeitgeber finden Sie über diese Angaben. Sie können sie jederzeit in Ihrem Personalprofil ändern.",
    availabilityTextStaffing:
      "Die Arbeitskräfte, die Sie jetzt überlassen können, nach Beruf und Herkunftsland, zum Beispiel 40 Schweißer von den Philippinen. Arbeitgeber finden Sie über diese Angaben. Sie können sie jederzeit in Ihrem Personalprofil ändern. Erfassen Sie vor dem Einreichen mindestens eine Gruppe.",
    agencyLicenceHeading: "Ihre Agenturlizenz",
    recruitmentLicenceHeading: "Ihre Vermittlungslizenz",
    agencyLicenceText:
      "Ein Zeitarbeitsunternehmen braucht vor dem Einreichen mindestens eine gültige Agenturlizenz: die Erlaubnis, Arbeitskräfte an Arbeitgeber zu überlassen, etwa eine deutsche Erlaubnis zur Arbeitnehmerüberlassung. Nur unser Team sieht sie.",
    recruitmentLicenceText:
      "Ein Personalvermittler braucht vor dem Einreichen mindestens eine gültige Lizenz: die Lizenz, Arbeitskräfte anzuwerben und zu vermitteln, etwa eine Overseas-Employment-Promoter-Lizenz in Pakistan oder eine DMW-Lizenz auf den Philippinen. Nur unser Team sieht sie.",
    seeLicences: "Lizenzen im Personalprofil ansehen",
    memberSubmits: (name: string) => `Der Inhaber oder ein Administrator von ${name} reicht das Unternehmen zur Prüfung ein.`,
  },
  pending: {
    title: "Ihr Unternehmen wartet auf die Prüfung",
    description: (name: string, days: number) =>
      `Unser Team prüft ${name}. Eine Prüfung dauert in der Regel ${deDays(days)}. Bis dahin wird Ihr Unternehmen Arbeitgebern nicht angezeigt.`,
    descriptionListed: (name: string, days: number) =>
      `Unser Team prüft ${name}. Eine Prüfung dauert in der Regel ${deDays(days)}. Ihr Unternehmen bleibt gelistet, während unser Team die Änderung prüft.`,
    nextHeading: "Was Sie jetzt tun können",
    tiles: {
      profile: { title: "Personalprofil vervollständigen", text: "Prüfen Sie die Länder und Berufe, über die Arbeitgeber Sie finden." },
      plan: { title: "Tarif wählen", text: "Vergleichen Sie die Tarife für Ihr Unternehmen." },
      invite: { title: "Team einladen", text: "Halten Sie Profil und Einträge gemeinsam aktuell." },
      dashboard: { title: "Zur Übersicht", text: "Sehen Sie, wie weit die Prüfung ist." },
    },
  },
} satisfies Translation<typeof en>;
