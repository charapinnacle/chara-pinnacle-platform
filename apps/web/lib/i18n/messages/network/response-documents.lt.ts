import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-documents";

export default {
  scan: { pending: "Tikrinamas", skipped: "Paruoštas", clean: "Paruoštas", rejected: "Atmestas: netinkamas PDF" },
  scanDone: (fileName: string, status: string) => `${fileName}: ${status}.`,
  fileProblem: (fileName: string, problem: string) => `${fileName}: ${problem}`,
  fileNotSent: "Failo nepavyko išsiųsti.",
  sendTimeout: (fileName: string) => `${fileName}: siuntimas užtruko per ilgai, todėl buvo sustabdytas. Patikrinkite ryšį ir bandykite dar kartą.`,
  sendFailed: (fileName: string) => `${fileName}: failo nepavyko išsiųsti. Bandykite dar kartą.`,
  sentChecking: (fileName: string) => `${fileName}: išsiųstas ir tikrinamas.`,
  removed: (fileName: string) => `${fileName}: pašalintas.`,
  notRemoved: "Dokumentas nepašalintas",
  notRemovedTryAgain: "Dokumentas nepašalintas. Bandykite dar kartą.",
  legend: "Patvirtinantys dokumentai (neprivaloma)",
  description: (limit: string) => `${limit}: PDF failus iki 15 MB kiekvieną. Juos atidaryti gali tik darbdavio nariai ir jūsų įmonė.`,
  attached: "Pridėti dokumentai",
  remove: "Pašalinti",
  sending: (fileName: string) => `Siunčiamas ${fileName}`,
  addFiles: "Pridėti PDF failų",
  stillChecking: "Failas dar tikrinamas. Jei tai užsitęs, pašalinkite jį ir pridėkite failą iš naujo.",
  checkAgain: "Tikrinti dar kartą",
  notOpened: "Dokumento nepavyko atidaryti",
  notOpenedTryAgain: "Dokumento nepavyko atidaryti. Bandykite dar kartą.",
  none: "Patvirtinančių dokumentų nėra.",
  list: "Patvirtinantys dokumentai",
  open: "Atidaryti",
} satisfies Translation<typeof en>;
