import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./site";

export default {
  description: `${BRAND_NAME} propojuje pracovníky, zaměstnavatele, náborové společnosti a agentury práce.`,
  skipToContent: "Přejít na hlavní obsah",
  cityNamesCredit: "Názvy měst z <link>GeoNames</link>, CC BY 4.0",
  language: "Jazyk",
  somethingWentWrong: "Něco se pokazilo",
  pageNotLoaded: "Tuto stránku se nepodařilo načíst",
  pageNotFound: "Stránka nenalezena",
  backToHome: "Zpět na úvodní stránku",
  goToHome: "Přejít na úvodní stránku",
  nothingChanged: "Nic se nezměnilo. Zkuste to za chvíli znovu.",
  tryAgain: "Zkusit znovu",
  checkConnection: "Zkontrolujte připojení a zkuste to znovu.",
  notification: "Oznámení",
  dismissNotification: "Zavřít oznámení",
  loading: "Načítání",
} satisfies Translation<typeof en>;
