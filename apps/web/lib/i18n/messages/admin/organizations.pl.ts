import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./organizations";

export default {
  title: "Organizacje",
  organisation: "Organizacja",
  searchLabel: "Szukaj organizacji",
  searchHint: "Część nazwy wyświetlanej, nazwy prawnej lub nazwy w adresie albo identyfikator organizacji.",
  noneFound: "Nie znaleziono organizacji",
  loadFailed: "Nie udało się wczytać organizacji",
  resultsCaption: "Organizacje",
  resultColumns: ["Organizacja", "Nazwa prawna", "Nazwa w adresie", "Status"],
  backToSearch: "Wróć do wyszukiwania organizacji",
  details: { legalName: "Nazwa prawna", addressName: "Nazwa w adresie", organisationId: "Identyfikator organizacji", status: "Status" },
  members: "Członkowie",
  memberColumns: ["Członek", "Rola", "Data dołączenia"],
  notAccepted: "Jeszcze nie zaakceptowano",
  vacancies: "Oferty pracy",
  vacanciesNote: "Ostatnie 100. Kandydaci nie są tu pokazywani.",
  noVacancies: "Ta organizacja nie ma ofert pracy.",
  vacancyColumns: ["Oferta pracy", "Status", "Widoczność"],
  partnerProfile: "Profil partnera",
  partnerProfileNote:
    "Ukrycie profilu usuwa go z widoku publicznego razem z jego ogłoszeniami i wpisami w katalogach. Właściciel i administratorzy otrzymują e-mailem powody.",
  visibility: "Widoczność",
  reinstate: "Przywróć tę organizację",
  suspend: "Zawieś tę organizację",
  reinstateNote:
    "Jej oferty pracy i profil partnera wracają, z wyjątkiem tych, które ukryto osobno. Właściciel i administratorzy otrzymują e-mail.",
  suspendNote:
    "Jej widoczne oferty pracy i profil partnera znikają z widoku publicznego, jej członkowie zostają wylogowani, a właściciel i administratorzy otrzymują e-mailem powody. Subskrypcja pozostaje bez zmian.",
} satisfies Translation<typeof en>;
