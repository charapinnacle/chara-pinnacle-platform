import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner-network";

export default {
  eyebrow: "Sieć partnerów",
  heading: "Dla agencji rekrutacyjnych i agencji pracy tymczasowej",
  forPartnersLink: "Jak to działa dla partnerów",
  forPartnersLead: "Dodaj swoją firmę do katalogów partnerów, w których pracodawcy szukają agencji rekrutacyjnych i agencji pracy tymczasowej.",
  howItWorks: "Jak to działa",
  getStarted: "Zacznij",
  recruitmentHeading: "Agencje rekrutacyjne",
  recruitmentText: "Pokaż swoją firmę tam, gdzie pracodawcy szukają partnerów rekrutacyjnych według kraju, zawodu i branży.",
  staffingHeading: "Agencje pracy tymczasowej",
  staffingText: "Pokaż, jakich pracowników i gdzie możesz zapewnić, aby pracodawcy znaleźli cię, gdy potrzebują personelu.",
  employersHeading: "Znajdź agencje rekrutacyjne i agencje pracy tymczasowej.",
  employersText:
    "Przeszukuj katalogi agencji rekrutacyjnych i agencji pracy tymczasowej według kraju, zawodu, branży i języka. Wyniki są uporządkowane według pasujących filtrów; żadna firma nie płaci za wyższą pozycję.",
  directories: (recruitment: string, staffing: string) =>
    `Pracodawcy znajdują firmy w katalogach partnerów: <recruitment>${recruitment}</recruitment> i <staffing>${staffing}</staffing>.`,
  laterPhase: "Zapotrzebowania kadrowe i zlecenia rekrutacyjne pojawią się w późniejszym etapie.",
  jobOrders: "Pracodawcy publikują zapotrzebowanie kadrowe, a firmy z katalogu znajdują je jako <link>zlecenia rekrutacyjne</link>.",
  recruitmentSignUp: "Zarejestruj się jako agencja rekrutacyjna",
  staffingSignUp: "Zarejestruj się jako agencja pracy tymczasowej",
  recruitmentBrowse: "Zobacz agencje rekrutacyjne",
  staffingBrowse: "Zobacz agencje pracy tymczasowej",
  steps: [
    { title: "Zarejestruj się", text: "Załóż konto firmowe jako agencja rekrutacyjna lub agencja pracy tymczasowej." },
    { title: "Opisz swoją firmę", text: "Dodaj dane firmy, kraje, które obsługujesz, oraz zawody i branże, w których działasz." },
    {
      title: "Pojaw się w katalogu",
      text: "Po weryfikacji danych firmy twój profil pojawi się w katalogach partnerów, które przeszukują pracodawcy.",
    },
  ],
} satisfies Translation<typeof en>;
