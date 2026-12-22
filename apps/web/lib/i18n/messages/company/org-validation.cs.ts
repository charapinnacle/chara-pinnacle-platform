import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./org-validation";

export default {
  identifierKinds: {
    registration_number: "Registrační číslo společnosti",
    vat_number: "DIČ",
    other: "Jiný identifikátor právnické osoby",
  },
  enterLegalName: "Zadejte oficiální název své společnosti.",
  legalNameTooShort: "Oficiální název musí mít alespoň 2 znaky.",
  legalNameTooLong: "Oficiální název může mít nejvýše 200 znaků.",
  displayNameTooLong: "Zobrazovaný název může mít nejvýše 200 znaků.",
  chooseCountry: "Vyberte zemi své společnosti.",
  chooseIndustry: "Vyberte obor své společnosti.",
  industryTooLong: "Obor může mít nejvýše 80 znaků.",
  industryControl: "Obor nesmí obsahovat řídicí znaky.",
  websiteInvalid: "Zadejte webovou adresu, která začíná http:// nebo https://.",
  chooseIdentifierKind: "Vyberte typ identifikátoru.",
  identifierTooLong: "Identifikátor může mít nejvýše 64 znaků.",
  identifierFormat: "Zadejte 4 až 32 písmen nebo číslic; mezery, tečky, pomlčky a lomítka se ignorují.",
  describeIndustry: "Popište svůj obor několika slovy.",
  descriptionTooLong: (max: number) => `Popis může mít nejvýše ${max} znaků.`,
  descriptionControl: "Odstraňte z popisu řídicí znaky.",
  descriptionTooShort: (min: number) => `Popište svou společnost alespoň ${min} znaky.`,
  enterIdentifier: "Zadejte registrační číslo, DIČ nebo jiný identifikátor své společnosti.",
  cityTooLong: "Název města může mít nejvýše 100 znaků.",
  cityControl: "Název města nesmí obsahovat řídicí znaky.",
} satisfies Translation<typeof en>;
