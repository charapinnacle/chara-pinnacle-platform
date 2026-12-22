import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./reference-data";

export default {
  name: "Nazwa",
  searchWords: "Słowa wyszukiwania",
  edit: "Edytuj",
  editTitle: (name: string) => `Edytuj: ${name}`,
  saved: (name: string) => `Zapisano: ${name}`,
  none: "Brak",
  actions: "Działania",
  errors: {
    nameTooShort: "Nazwa musi mieć co najmniej 2 znaki.",
    nameTooLong: "Nazwa może mieć najwyżej 120 znaków.",
    nameControl: "Nazwa nie może zawierać znaków sterujących.",
    tooManyWords: (max: number) => `Podaj najwyżej ${max} słów wyszukiwania.`,
    wordTooLong: (max: number) => `Każde słowo wyszukiwania może mieć najwyżej ${max} znaków.`,
    nameLength: "Podaj nazwę o długości od 2 do 120 znaków.",
  },
  industries: {
    title: "Branże",
    intro: "Branże, z których wybierają firmy, oferty pracy i kandydaci. Zmiana od razu pojawia się na każdej liście branż i zostaje zapisana w dzienniku audytu.",
    failure: "Branża nie została zapisana",
    add: "Dodaj branżę",
    addTitle: "Nowa branża",
    nameHint: "Tak, jak pokazuje ją każda lista branż.",
    wordsHint: "Oddzielone przecinkami, na przykład logistyka, fracht, magazyn. Wpisanie dowolnego z nich znajduje tę branżę.",
    save: "Zapisz branżę",
    listDescription: "Każdą branżę można znaleźć po nazwie i po słowach wyszukiwania.",
    industry: "Branża",
    otherTitle: "Wpisane przy „Inne”",
    otherDescription:
      "Co wpisały firmy, które wybrały „Inne”. Jeśli jakaś nazwa powtarza się często, dodaj słowo wyszukiwania do branży albo dodaj nową branżę.",
    noOther: "Żadna firma nie wybrała jeszcze „Inne”",
    companies: "Firmy",
    nameTaken: "Inna branża ma już tę nazwę.",
    limitReached: "Nie można dodać więcej branż: wszystkie cztery wolne kody są zajęte.",
  },
  occupations: {
    title: "Zawody",
    intro:
      "Zawody, z których wybierają kandydaci, oferty pracy i partnerzy, po jednym dla każdej grupy ISCO-08. Aby wpisywana przez ludzi nazwa stanowiska prowadziła do zawodu, dodaj ją jako słowo wyszukiwania. Zmiana od razu pojawia się na każdej liście zawodów i zostaje zapisana w dzienniku audytu.",
    failure: "Zawód nie został zapisany",
    nameHint: "Tak, jak pokazuje go każda lista zawodów.",
    wordsHint: "Oddzielone przecinkami, na przykład DevOps, backend, full stack. Wpisanie dowolnego z nich znajduje ten zawód.",
    save: "Zapisz zawód",
    find: "Znajdź zawód",
    findHint: "Część nazwy, słowo wyszukiwania lub kod.",
    noMatch: "Brak pasujących zawodów",
    occupation: "Zawód",
    code: "Kod",
    nameTaken: "Inny zawód ma już tę nazwę.",
  },
} satisfies Translation<typeof en>;
