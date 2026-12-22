import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-documents";

export default {
  scan: { pending: "Kontroluje se", skipped: "Připraveno", clean: "Připraveno", rejected: "Odmítnuto: neplatný soubor PDF" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "Soubor se nepodařilo odeslat.",
  sendTimeout: (fileName: string) => `${fileName}: odesílání trvalo příliš dlouho, proto bylo zastaveno. Zkontrolujte připojení a zkuste to znovu.`,
  sendFailed: (fileName: string) => `${fileName}: soubor se nepodařilo odeslat. Zkuste to znovu.`,
  sentChecking: (fileName: string) => `${fileName}: odesláno, soubor se kontroluje.`,
  removed: (fileName: string) => `${fileName}: odebráno.`,
  notRemoved: "Dokument nebyl odebrán",
  notRemovedTryAgain: "Dokument nebyl odebrán. Zkuste to znovu.",
  legend: "Podpůrné dokumenty (nepovinné)",
  description: (limit: string) => `${limit}: soubory PDF do 15 MB. Otevřít je mohou jen členové zaměstnavatele a vaše společnost.`,
  attached: "Přiložené dokumenty",
  remove: "Odebrat",
  sending: (fileName: string) => `Odesílání: ${fileName}`,
  addFiles: "Přidat soubory PDF",
  stillChecking: "Soubor se ještě kontroluje. Pokud to tak zůstane, odeberte ho a přidejte soubor znovu.",
  checkAgain: "Zkontrolovat znovu",
  notOpened: "Dokument se nepodařilo otevřít",
  notOpenedTryAgain: "Dokument se nepodařilo otevřít. Zkuste to znovu.",
  none: "Žádné podpůrné dokumenty.",
  list: "Podpůrné dokumenty",
  open: "Otevřít",
} satisfies Translation<typeof en>;
