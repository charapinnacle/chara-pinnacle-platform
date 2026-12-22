import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./site";

export default {
  description: `${BRAND_NAME} łączy pracowników, pracodawców, agencje rekrutacyjne i agencje pracy tymczasowej.`,
  skipToContent: "Przejdź do treści głównej",
  cityNamesCredit: "Nazwy miast z <link>GeoNames</link>, CC BY 4.0",
  language: "Język",
  somethingWentWrong: "Coś poszło nie tak",
  pageNotLoaded: "Nie udało się wczytać tej strony",
  pageNotFound: "Nie znaleziono strony",
  backToHome: "Wróć na stronę główną",
  goToHome: "Przejdź na stronę główną",
  nothingChanged: "Nic nie zostało zmienione. Spróbuj ponownie za chwilę.",
  tryAgain: "Spróbuj ponownie",
  checkConnection: "Sprawdź połączenie i spróbuj ponownie.",
  notification: "Powiadomienie",
  dismissNotification: "Zamknij powiadomienie",
  loading: "Wczytywanie",
} satisfies Translation<typeof en>;
