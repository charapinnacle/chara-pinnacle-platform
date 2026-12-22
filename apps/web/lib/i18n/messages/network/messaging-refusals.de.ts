import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./messaging-refusals";

export default {
  releaseOff: "Nachrichten sind derzeit nicht verfügbar.",
  send: {
    closed: "Diese Unterhaltung ist für neue Nachrichten geschlossen.",
    orgSuspended: "Solange eine Organisation in dieser Unterhaltung gesperrt ist, können keine neuen Nachrichten gesendet werden.",
    aal2Required: "Bestätigen Sie die Zwei-Schritt-Verifizierung erneut und senden Sie dann die Nachricht.",
    forbidden: "Sie können in dieser Unterhaltung keine Nachrichten mehr senden.",
    rateLimited: "Sie haben in kurzer Zeit viele Nachrichten gesendet. Warten Sie eine Minute und senden Sie diese dann erneut.",
    invalid: "Prüfen Sie die Nachricht: Sie ist leer, zu lang oder enthält Sonderzeichen.",
  },
  open: {
    closed: "Hier kann keine Unterhaltung mehr begonnen werden.",
    orgSuspended: "Solange eine Organisation gesperrt ist, kann keine Unterhaltung begonnen werden.",
    forbidden: "Sie können hier keine Unterhaltung beginnen.",
  },
  block: {
    alreadyClosed: "Diese Unterhaltung ist bereits für neue Nachrichten geschlossen.",
    notBlocked: "Diese Unterhaltung ist nicht blockiert.",
    onlyBlocker: "Nur die Person, die diese Unterhaltung blockiert hat, kann die Blockierung aufheben.",
    rateLimited: "Sie haben heute viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
  },
} satisfies Translation<typeof en>;
