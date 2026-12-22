import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./start";

const B = BRAND_NAME;

export default {
  welcomeTitle: "Witaj",
  company: {
    title: "Opowiedz nam o swojej firmie",
    partnerDescription: "Nasz zespół sprawdza te dane, zanim firma pojawi się na liście. Większość z nich możesz później edytować.",
    employerDescription: "Tak widzą cię kandydaci. Większość tych danych możesz później edytować.",
  },
  worker: {
    title: "Utwórz swój CHARA Passport",
    description: "Jeden profil do każdej aplikacji. Pracodawca widzi go tylko wtedy, gdy aplikujesz na jedną z jego ofert pracy.",
  },
  chooseKind: {
    title: "Wybierz typ konta",
    description: `Powiedz nam, jak będziesz korzystać z ${B}, i zaakceptuj odpowiednie dokumenty, aby dokończyć zakładanie konta.`,
  },
  setUp: {
    worker: "Skonfiguruj konto pracownika",
    company: "Skonfiguruj konto pracodawcy",
    recruitment_company: "Skonfiguruj konto agencji rekrutacyjnej",
    staffing_company: "Skonfiguruj konto agencji pracy tymczasowej",
  },
  documentChanged: "Dokument zaakceptowany przy rejestracji zmienił się lub nie został zapisany. Zaakceptuj aktualną wersję, aby kontynuować.",
  acceptAndContinue: "Akceptuj i kontynuuj",
  security: {
    title: "Zabezpiecz swoje konto",
    description: `Jako właściciel widzisz dokumenty kandydatów i rozliczenia firmy, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
  },
  welcome: {
    title: (name: string) => `Witamy w ${B}, ${name}`,
    companyDescription: "Firma jest skonfigurowana, a konto zabezpieczone. Wybierz, od czego zacząć.",
    workerDescription: "Twój CHARA Passport jest gotowy. Wybierz, od czego zacząć.",
    companyTiles: {
      postJob: { title: "Opublikuj pierwszą ofertę pracy", text: "Opisz stanowisko i opublikuj ofertę." },
      invite: { title: "Zaproś swój zespół", text: "Zatrudniaj razem ze współpracownikami." },
      plan: { title: "Sprawdź swój plan", text: "Porównaj plany i wybierz swój." },
    },
    workerTiles: {
      search: { title: "Szukaj pracy", text: "Znajdź oferty pasujące do twoich umiejętności." },
      passport: { title: "Uzupełnij swój CHARA Passport", text: "Dodaj zawód, umiejętności i języki." },
      availability: { title: "Ustaw dostępność", text: "Powiedz pracodawcom, kiedy możesz zacząć." },
    },
  },
} satisfies Translation<typeof en>;
