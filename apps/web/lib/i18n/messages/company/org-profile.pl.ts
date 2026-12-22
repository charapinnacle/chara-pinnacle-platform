import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-profile";

export default {
  title: "Profil firmy",
  descriptionPartner: "Pracodawcy widzą w twoim profilu nazwę wyświetlaną, stronę internetową i opis. Nazwa prawna nie jest pokazywana.",
  descriptionEmployer:
    "Kandydaci widzą w twoich ofertach pracy nazwę wyświetlaną, kraj, branżę i stronę internetową. Nazwa prawna nie jest pokazywana.",
  identifierFallback: "Identyfikator",
  noIdentifier: "Nie zapisano jeszcze numeru rejestrowego firmy ani numeru VAT.",
  sections: {
    logo: "Logo firmy",
    details: "Dane firmy",
    companyPage: "Strona firmy",
    identifier: "Identyfikator firmy",
  },
  listedNotice: (name: string) =>
    `Zmiana nazwy prawnej lub identyfikatora firmy odsyła firmę „${name}” do ponownej weryfikacji; pozostaje ona na liście, dopóki nasz zespół nie podejmie decyzji. Nazwa wyświetlana, strona internetowa i opis zmieniają się od razu.`,
  profileSections: "Sekcje profilu",
  onThisPage: "Na tej stronie",
  onlyNumber: "Widoczna jest tylko liczba: nikt nie widzi, kto obserwuje twoją firmę.",
  identifierLocked: "Nie można go zmienić po rozpoczęciu płatności za firmę.",
  youCorrectHere: "Możesz go poprawić tutaj.",
  ownerCorrectsHere: "Poprawia go właściciel na tej stronie.",
  youRecordOnBilling: "Możesz go zapisać lub poprawić na stronie rozliczeń.",
  ownerRecordsOnBilling: "Zapisuje go lub poprawia właściciel na stronie rozliczeń.",
  goToBilling: "Przejdź do rozliczeń",
} satisfies Translation<typeof en>;
