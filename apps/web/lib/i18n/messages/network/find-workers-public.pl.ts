import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./find-workers-public";

export default {
  title: "Znajdź pracowników",
  lead: "Pracodawcy oraz agencje rekrutacyjne i agencje pracy tymczasowej z płatnym planem wyszukują pracowników, którzy zgodzili się być widoczni: według zawodu, kraju zamieszkania, krajów, w których chcą pracować, języków, doświadczenia i dostępności.",
  searchHeading: "Szukaj pracowników",
  findWorkersFor: (name: string) => `Znajdź pracowników dla: <name>${name}</name>`,
  workerNote: "Wyszukiwarka pracowników jest dla firm. To ty decydujesz, czy firmy mogą cię znaleźć.",
  inPassport: "Wyszukiwarka pracowników w twoim paszporcie",
  otherNote: "Wyszukiwarka pracowników jest dla członków pracodawców, agencji rekrutacyjnych i agencji pracy tymczasowej.",
  visitorNote: "Zaloguj się na konto firmy, aby wyszukiwać pracowników, albo zobacz plany obejmujące wyszukiwarkę pracowników.",
  seePlans: "Zobacz plany",
  cardHeading: "Co pokazuje karta",
  cardShows:
    "Każdy pracownik jest widoczny jako karta: zawód, nagłówek, umiejętności, lata doświadczenia, języki, dostępność, kraj zamieszkania, preferowane kraje i kraje, w których może pracować, a tylko za zgodą pracownika także szkolenia, historia zatrudnienia i preferowane branże.",
  cardNever:
    "Karta nigdy nie pokazuje imienia i nazwiska pracownika, zdjęcia, adresu e-mail, numeru telefonu ani dokumentów, ani nazw poprzednich pracodawców. Pracownik może w każdej chwili przestać być widoczny.",
  fairHeading: "Uczciwe wyszukiwanie",
  fairFilters:
    "Filtry nigdy nie korzystają z cech wrażliwych, takich jak płeć, wiek, narodowość czy wyznanie. Liczba wyszukiwań jest ograniczona, a kart nie można eksportować.",
  fairRules:
    "Jeśli przepisy kraju pracownika nie pozwalają na bezpośrednie zatrudnienie w twoim kraju docelowym lub wymagają licencjonowanego partnera, karta o tym informuje i kieruje do partnerów rekrutacyjnych.",
} satisfies Translation<typeof en>;
