import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./how-it-works";

const B = BRAND_NAME;

export default {
  title: `So funktioniert ${B}`,
  lead: "Ein Ort, an dem Arbeitskräfte Stellen und Arbeitgeber Bewerber finden.",
  forWorkers: "Für Arbeitskräfte",
  forEmployers: "Für Arbeitgeber",
  workerSteps: [
    {
      title: "Profil erstellen",
      text: "Legen Sie ein Konto an und füllen Sie Ihr Profil aus: Beruf, Fähigkeiten, Sprachen, Erfahrung und Dokumente.",
    },
    { title: "Stellen suchen", text: "Suchen Sie offene Stellen nach Land, Beruf, Branche, Gehalt und mehr." },
    { title: "Bewerben", text: "Bewerben Sie sich auf eine Stelle und wählen Sie, welche Ihrer Dokumente der Arbeitgeber sehen darf." },
    { title: "Bewerbung verfolgen", text: "Verfolgen Sie jede Bewerbung in Ihrem Verlauf, bis der Arbeitgeber entschieden hat." },
  ],
  employerSteps: [
    { title: "Registrieren", text: "Registrieren Sie Ihre Organisation und laden Sie Ihr Team ein." },
    { title: "Veröffentlichen", text: "Veröffentlichen Sie eine Stelle mit Ort, Vergütung und Bedingungen." },
    {
      title: "Bewerber prüfen",
      text: "Prüfen Sie die Bewerber, führen Sie sie durch die Phasen Ihres Auswahlprozesses und setzen Sie die besten auf die Shortlist.",
    },
    {
      title: "Tarif wählen",
      text: "Wählen Sie auf der Abrechnungsseite Ihrer Organisation einen Tarif, wenn Sie mehr Stellen oder Teammitglieder brauchen.",
    },
  ],
} satisfies Translation<typeof en>;
