import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-status";

export default {
  failure: "Der Bedarf wurde nicht geändert",
  heading: "Statusaktionen",
  buttons: { publish: "Veröffentlichen", reopen: "Wieder öffnen", pause: "Pausieren", close: "Schließen", fill: "Als besetzt markieren" },
  extendBy: (days: number) => `Um ${formatCount(days, "de")} ${plural("de", days, { one: "Tag", other: "Tage" })} verlängern`,
  done: {
    reopened: "Der Bedarf ist wieder offen",
    paused: "Der Bedarf ist pausiert",
    extended: "Das Enddatum wurde verschoben",
    filled: "Der Bedarf ist als besetzt markiert",
    published: "Der Bedarf ist veröffentlicht",
    closed: "Der Bedarf ist geschlossen",
  },
  notOpened: "Dieser Bedarf wurde nicht geöffnet.",
  notOpenedMakeRoom: "Dieser Bedarf wurde nicht geöffnet. Pausieren oder schließen Sie einen offenen Bedarf, um Platz zu schaffen.",
  notOpenedFeature:
    "Dieser Bedarf wurde nicht geöffnet. Bearbeiten Sie ihn, sodass nur ein Zielland bleibt, oder <link>wechseln Sie zu einem höheren Tarif</link>.",
  cancel: "Abbrechen",
  publishTitle: "Diesen Bedarf veröffentlichen",
  closeTitle: "Diesen Bedarf schließen",
  fillTitle: "Diesen Bedarf als besetzt markieren?",
  fillBody: "Das ist endgültig. Ein besetzter Bedarf kann nicht wieder geöffnet oder geändert werden, und Partner können keine Angebote mehr dazu abgeben.",
  publishFailure: "Der Bedarf wurde nicht veröffentlicht",
  whoCanSeeIt: "Wer kann ihn sehen?",
  visibility: { private: "Nur von mir eingeladene Partner", job_order_marketplace: "Marktplatz für Personalaufträge" },
  visibilityDescriptions: {
    private: "Nur die Personalvermittler und Zeitarbeitsunternehmen, die Sie einladen, sehen ihn.",
    job_order_marketplace: "Gelistete Partner, die das Land und die Berufe abdecken, sehen ihn als Personalauftrag und können ein Angebot abgeben.",
  },
  showIdentity: "Unseren Firmennamen anzeigen",
  showIdentityMeta: "Aus: Partner sehen nur Ihre Branche und das Land, bis Sie sie einladen oder in die engere Wahl nehmen.",
  closesOn: (date: string, days: number) =>
    `Wird er heute veröffentlicht, endet er am ${date}, sofern Sie ihn nicht um jeweils ${days} ${plural("de", days, { one: "Tag", other: "Tage" })} verlängern.`,
  publishSubmit: "Bedarf veröffentlichen",
  closeFailure: "Der Bedarf wurde nicht geschlossen",
  closeBody: "Ein geschlossener Bedarf kann nicht wieder geöffnet werden. Partner können keine Angebote mehr abgeben, und was sie gesendet haben, bleibt lesbar.",
  closeLegend: "Warum schließen Sie ihn?",
  reasons: {
    filled: { label: "Besetzt", description: "Sie haben die Arbeitskräfte gefunden. Das ist endgültig." },
    cancelled: { label: "Abgesagt", description: "Sie brauchen die Arbeitskräfte nicht mehr. Das ist endgültig." },
  },
  closeSubmit: "Bedarf schließen",
  chooseVisibility: "Wählen Sie, wer diesen Bedarf sehen kann.",
  chooseCloseReason: "Wählen Sie, warum Sie diesen Bedarf schließen.",
} satisfies Translation<typeof en>;
