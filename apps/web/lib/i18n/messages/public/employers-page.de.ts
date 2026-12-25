import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./employers-page";

export default {
  eyebrow: "Für Arbeitgeber",
  heading: "Stellen Sie aus dem globalen Arbeitskräftenetzwerk ein.",
  lead: "Veröffentlichen Sie eine Stelle, prüfen Sie alle Bewerber in einem Ablauf und halten Sie sie in jeder Phase auf dem Laufenden.",
  seePricing: "Preise ansehen",
  stepsEyebrow: "So funktioniert die Einstellung",
  stepsTitle: "Von der Stelle zur Einstellung in drei Schritten.",
  steps: [
    {
      title: "Stelle veröffentlichen",
      text: "Legen Sie Ort, Vergütung, Bedingungen, Unterkunft und Visa-Unterstützung fest und geben Sie an, ob lokale oder internationale Bewerber willkommen sind.",
    },
    {
      title: "Bewerber in einem Ablauf prüfen",
      text: "Führen Sie jeden Bewerber durch die Phasen, ergänzen Sie Notizen für Ihr Team und erstellen Sie eine Shortlist, wenn Ihr Tarif sie enthält.",
    },
    { title: "Einstellen und alle informieren", text: "Der Bewerber verfolgt jede Phase seiner Bewerbung in seiner eigenen Übersicht." },
  ],
  factsEyebrow: "Was Sie bekommen",
  factsTitle: "Gemacht für Teams, die gemeinsam einstellen.",
  factsLabel: "Was Ihre Organisation bekommt",
  facts: [
    { title: "Ihr Team mit Rollen", text: "Laden Sie Kollegen als Administratoren oder Mitglieder ein, bis zur Teamgröße Ihres Tarifs." },
    {
      title: "Zweistufige Verifizierung",
      text: "Inhaber und Administratoren bestätigen einen zweiten Schritt, bevor sie Bewerber, das Team, das Unternehmensprofil oder die Abrechnung öffnen.",
    },
    {
      title: "Dokumente sicher öffnen",
      text: "Bewerberdokumente öffnen sich über zeitlich begrenzte Links, und der Bewerber sieht, welche Organisation sie geöffnet hat.",
    },
    {
      title: "Meldungen und Moderation",
      text: "Jeder kann eine Stelle melden, und das Team für Vertrauen und Sicherheit kann sie mit schriftlicher Begründung ausblenden.",
    },
  ],
  pricing: "Preise",
  perExcludingVat: (per: string) => `${per}, zzgl. MwSt.`,
  planName: (name: string) => `Tarif ${name}.`,
  freeTrial: (days: number) => `${days} ${plural("de", days, { one: "Tag", other: "Tage" })} kostenlos testen.`,
  higherPlans: "Höhere Tarife finden Sie auf der Preisseite.",
  plansOnPricingPage: "Die Tarife und ihre Preise finden Sie auf der Preisseite.",
  seeAllPlans: "Alle Tarife ansehen",
  readyToHire: "Bereit einzustellen?",
} satisfies Translation<typeof en>;
