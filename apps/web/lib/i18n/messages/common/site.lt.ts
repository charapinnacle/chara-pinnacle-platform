import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./site";

export default {
  description: `${BRAND_NAME} sujungia darbuotojus, darbdavius, įdarbinimo agentūras ir laikinojo įdarbinimo įmones.`,
  skipToContent: "Pereiti prie pagrindinio turinio",
  cityNamesCredit: "Miestų pavadinimai iš <link>GeoNames</link>, CC BY 4.0",
  language: "Kalba",
  somethingWentWrong: "Kažkas nepavyko",
  pageNotLoaded: "Šio puslapio nepavyko įkelti",
  pageNotFound: "Puslapis nerastas",
  backToHome: "Grįžti į pradžios puslapį",
  goToHome: "Eiti į pradžios puslapį",
  nothingChanged: "Niekas nepakeista. Netrukus bandykite dar kartą.",
  tryAgain: "Bandyti dar kartą",
  checkConnection: "Patikrinkite interneto ryšį ir bandykite dar kartą.",
  notification: "Pranešimas",
  dismissNotification: "Uždaryti pranešimą",
  loading: "Įkeliama",
} satisfies Translation<typeof en>;
