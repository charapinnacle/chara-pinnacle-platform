import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./start";

const B = BRAND_NAME;

export default {
  welcomeTitle: "Willkommen",
  company: {
    title: "Erzählen Sie uns von Ihrem Unternehmen",
    partnerDescription: "Unser Team prüft diese Angaben, bevor Ihr Unternehmen gelistet wird. Die meisten davon können Sie später bearbeiten.",
    employerDescription: "So sehen Bewerber Sie. Das meiste davon können Sie später bearbeiten.",
  },
  worker: {
    title: "Erstellen Sie Ihren CHARA Passport",
    description: "Ein Profil für jede Bewerbung. Ein Arbeitgeber sieht es nur, wenn Sie sich auf eine seiner Stellen bewerben.",
  },
  chooseKind: {
    title: "Wählen Sie Ihre Kontoart",
    description: `Sagen Sie uns, wie Sie ${B} nutzen werden, und akzeptieren Sie die zugehörigen Dokumente, um Ihr Konto fertig anzulegen.`,
  },
  setUp: {
    worker: "Richten Sie Ihr Konto als Arbeitskraft ein",
    company: "Richten Sie Ihr Konto als Arbeitgeber ein",
    recruitment_company: "Richten Sie Ihr Konto als Personalvermittler ein",
    staffing_company: "Richten Sie Ihr Konto als Zeitarbeitsunternehmen ein",
  },
  documentChanged: "Ein Dokument, das Sie bei der Registrierung akzeptiert haben, wurde geändert oder nicht erfasst. Akzeptieren Sie die aktuelle Version, um fortzufahren.",
  acceptAndContinue: "Akzeptieren und fortfahren",
  security: {
    title: "Sichern Sie Ihr Konto",
    description: `Als Inhaber sehen Sie die Dokumente von Bewerbern und die Abrechnung Ihres Unternehmens, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
  },
  welcome: {
    title: (name: string) => `Willkommen bei ${B}, ${name}`,
    companyDescription: "Ihr Unternehmen ist eingerichtet und Ihr Konto geschützt. Wählen Sie, womit Sie beginnen.",
    workerDescription: "Ihr CHARA Passport ist bereit. Wählen Sie, womit Sie beginnen.",
    companyTiles: {
      postJob: { title: "Erste Stelle veröffentlichen", text: "Beschreiben Sie die Stelle und veröffentlichen Sie sie." },
      invite: { title: "Team einladen", text: "Stellen Sie gemeinsam mit Ihren Kollegen ein." },
      plan: { title: "Tarif prüfen", text: "Vergleichen Sie die Tarife und wählen Sie Ihren." },
    },
    workerTiles: {
      search: { title: "Stellen suchen", text: "Finden Sie Stellen, die zu Ihren Fähigkeiten passen." },
      passport: { title: "CHARA Passport vervollständigen", text: "Fügen Sie Beruf, Fähigkeiten und Sprachen hinzu." },
      availability: { title: "Verfügbarkeit angeben", text: "Sagen Sie Arbeitgebern, wann Sie anfangen können." },
    },
  },
} satisfies Translation<typeof en>;
