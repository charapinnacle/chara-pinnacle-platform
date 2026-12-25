import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./info-pages";

const B = BRAND_NAME;

export default {
  about: {
    title: `O ${B}`,
    lead: "Budujemy globalną sieć pracy",
    whoConnectsHeading: `Kogo łączy ${B}`,
    whoConnects: `${B} łączy pracowników i pracodawców. Platforma pozwala im się odnaleźć, tworzyć uporządkowane profile, znajdować możliwości i nawiązywać kontakty zawodowe. Agencje rekrutacyjne i agencje pracy tymczasowej dołączą w późniejszym etapie.`,
    howWeWorkHeading: "Jak działamy",
    howWeWork: "Prywatność jest domyślna, oferty są wyświetlane według tych samych zasad dla wszystkich, a zasady platformy są jawne.",
    whoIsBehindHeading: `Kto stoi za ${B}`,
    whoIsBehind: `Dane firmy prowadzącej ${B} znajdziesz na stronie <imprint>Nota prawna</imprint>. Aby się z nami skontaktować, zobacz <contact>Kontakt</contact>.`,
  },
  contact: {
    title: "Kontakt",
    lead: "Napisz do nas lub do osób kontaktowych w sprawie twoich danych.",
    detailsHeading: "Dane kontaktowe",
    complaintsHeading: "Skargi",
    complain:
      "Aby złożyć skargę na ofertę, konto, płatność lub decyzję, <link>złóż skargę</link> ze swojego konta i dołącz dowody. Jeśli nie masz konta, napisz na adres podany powyżej.",
    process: (document: string) => `Sposób rozpatrywania skarg opisuje dokument <link>${document}</link>.`,
  },
  imprint: {
    title: "Nota prawna",
    lead: "Informacje o firmie, która prowadzi tę witrynę.",
    legalEntity: "Podmiot prawny",
  },
  trustSafety: {
    title: "Zaufanie i bezpieczeństwo",
    lead: `Na czym możesz polegać, korzystając z ${B} jako pracownik lub pracodawca.`,
    payingHeading: "Zaufania nie można kupić",
    paying:
      "Opłacenie planu nie sprawia, że organizacja staje się zweryfikowana, ani nie przesuwa jej ofert wyżej w wynikach wyszukiwania. Każda aktualna oferta jest wyświetlana według tych samych zasad, niezależnie od planu pracodawcy.",
    documentsHeading: "Twoje dokumenty pozostają prywatne",
    documents: `Przesłane dokumenty są domyślnie prywatne. Pracodawca widzi dokument tylko wtedy, gdy udostępnisz go w aplikacji, a wycofanie aplikacji kończy udostępnianie. Pracownicy ${B} nie mogą otwierać twoich dokumentów.`,
    moderatedHeading: "Oferty są moderowane",
    moderated: "Oferta, która narusza nasze zasady, może zostać ukryta na stronach publicznych. Pracodawca dowiaduje się, dlaczego, i może złożyć odwołanie.",
    reportingHeading: "Zgłaszanie",
    reporting: `Jeśli oferta, firma lub strona w ${B} jest niezgodna z prawem, wprowadza w błąd lub narusza nasze zasady, daj nam znać. Nie potrzebujesz konta, a każde zgłoszenie otrzymuje numer referencyjny.`,
    reportJob: "Zgłoś ofertę",
    reportCompany: "Zgłoś firmę",
    reportProfile: "Zgłoś profil",
    reportContent: "Zgłoś treść",
    myReports: "Jeśli masz konto, w sekcji <link>Moje zgłoszenia</link> zobaczysz, co stało się z twoimi zgłoszeniami.",
    rulesHeading: "Zasady i skargi",
    rules: "Zasady obowiązujące wszystkich i sposób składania skarg są spisane.",
    makeComplaint: "Złóż skargę",
  },
} satisfies Translation<typeof en>;
