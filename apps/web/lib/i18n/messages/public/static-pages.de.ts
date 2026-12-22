import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./static-pages";

const B = BRAND_NAME;

export default {
  home: { title: `${B} — das globale Arbeitskräftenetzwerk`, description: `${B} bringt Arbeitskräfte und Arbeitgeber zusammen: ein Profil, offene Stellen und jede Bewerbung bis zur Entscheidung verfolgt.` },
  jobs: { title: `Jobs finden — ${B}`, description: `Durchsuchen Sie offene Stellen von Arbeitgebern auf ${B} nach Land, Beruf, Branche, Gehalt, Unterkunft und Visa-Unterstützung.` },
  pricing: { title: `Preise — ${B}`, description: `${B} ist für Arbeitskräfte kostenlos. Abonnements und Preise für Arbeitgeber, die Stellen veröffentlichen und Bewerbungen prüfen.` },
  howItWorks: { title: `So funktioniert ${B}`, description: `Wie Arbeitskräfte und Arbeitgeber ${B} nutzen, Schritt für Schritt: vom Profil und der Suche bis zur Bewerbung und Entscheidung.` },
  employers: { title: `Für Arbeitgeber — ${B}`, description: `Einstellen mit ${B}: Stelle veröffentlichen, alle Bewerbungen an einem Ort prüfen und Bewerber in jeder Phase informieren.` },
  trustSafety: { title: `Vertrauen und Sicherheit — ${B}`, description: `Wie ${B} mit Stellen, Dokumenten und Beschwerden umgeht: private Dokumente, geprüfte Stellen und offene Regeln für alle.` },
  about: { title: `Über uns — ${B}`, description: `Was ${B} ist, was es Arbeitskräften und Arbeitgebern bietet und wo Sie das Unternehmen finden, das die Plattform betreibt.` },
  contact: { title: `Kontakt — ${B}`, description: `So erreichen Sie ${B}, die Kontakte für Datenschutz und wo Sie eine Beschwerde über eine Stelle einreichen.` },
  imprint: { title: `Impressum — ${B}`, description: `Die rechtlichen Angaben zum Unternehmen, das ${B} betreibt: Name, Anschrift, Registrierung und Kontaktdaten.` },
} satisfies Translation<typeof en>;
