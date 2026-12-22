import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-validation";

export default {
  identifierKinds: {
    registration_number: "Numer rejestrowy firmy",
    vat_number: "Numer VAT",
    other: "Inny identyfikator podmiotu prawnego",
  },
  enterLegalName: "Podaj nazwę prawną swojej firmy.",
  legalNameTooShort: "Nazwa prawna musi mieć co najmniej 2 znaki.",
  legalNameTooLong: "Nazwa prawna może mieć najwyżej 200 znaków.",
  displayNameTooLong: "Nazwa wyświetlana może mieć najwyżej 200 znaków.",
  chooseCountry: "Wybierz kraj firmy.",
  chooseIndustry: "Wybierz branżę firmy.",
  industryTooLong: "Branża może mieć najwyżej 80 znaków.",
  industryControl: "Branża nie może zawierać znaków sterujących.",
  websiteInvalid: "Podaj adres strony zaczynający się od http:// lub https://.",
  chooseIdentifierKind: "Wybierz rodzaj identyfikatora.",
  identifierTooLong: "Identyfikator może mieć najwyżej 64 znaki.",
  identifierFormat: "Podaj od 4 do 32 liter lub cyfr; spacje, kropki, łączniki i ukośniki są pomijane.",
  describeIndustry: "Opisz swoją branżę w kilku słowach.",
  descriptionTooLong: (max: number) => `Opis może mieć najwyżej ${max} znaków.`,
  descriptionControl: "Usuń znaki sterujące z opisu.",
  descriptionTooShort: (min: number) => `Opisz swoją firmę w co najmniej ${min} znakach.`,
  enterIdentifier: "Podaj numer rejestrowy, numer VAT lub inny identyfikator swojej firmy.",
  cityTooLong: "Nazwa miasta może mieć najwyżej 100 znaków.",
  cityControl: "Nazwa miasta nie może zawierać znaków sterujących.",
} satisfies Translation<typeof en>;
