import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./passport-actions";

export default {
  alreadyAdded: "To już jest w twoim CHARA Passport.",
  checkValues: "Sprawdź wartości i spróbuj ponownie.",
  dateRefused: "Wybierz dzisiejszą lub późniejszą datę, która nie jest zbyt odległa.",
  entryGone: "Tego wpisu nie ma już w twoim CHARA Passport. Odśwież stronę.",
  limits: {
    worker_skills: "Osiągnięto limit umiejętności w twoim CHARA Passport.",
    worker_languages: "Osiągnięto limit języków w twoim CHARA Passport.",
    worker_preferred_countries: "Osiągnięto limit preferowanych krajów w twoim CHARA Passport.",
    worker_training: "Osiągnięto limit wpisów o szkoleniach w twoim CHARA Passport.",
    worker_education: "Osiągnięto limit wpisów o wykształceniu w twoim CHARA Passport.",
    worker_employment_history: "Osiągnięto limit wpisów w historii zatrudnienia w twoim CHARA Passport.",
    worker_preferred_industries: "Osiągnięto limit preferowanych branż w twoim CHARA Passport.",
  },
  releaseOff: "Wyszukiwarka pracowników jest obecnie niedostępna.",
  wordingChanged: "Treść zgody się zmieniła. Odśwież stronę i przeczytaj aktualną wersję, zanim to włączysz.",
  notActive: "Twoja karta nie może być pokazywana, dopóki konto jest zawieszone lub usuwane.",
  showCardFirst: "Najpierw pokaż swoją kartę w wyszukiwarce pracowników.",
} satisfies Translation<typeof en>;
