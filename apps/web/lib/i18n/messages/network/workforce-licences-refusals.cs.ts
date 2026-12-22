import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-licences-refusals";

export default {
  releaseOff: "Licence teď nelze měnit.",
  suspended: "Tato organizace je pozastavena, proto nelze měnit její licence.",
  gone: "Tato licence už neexistuje.",
  dateOutOfRange: "Vyberte dnešní nebo pozdější datum v povoleném rozsahu.",
  numberFormatThisCountry: "Číslo neodpovídá obvyklému formátu čísel licencí v této zemi",
  duplicateNumber: "Toto číslo pro tuto zemi už jste přidali.",
  invalidFile: "Vyberte soubor PDF, JPG nebo PNG o velikosti nejvýše 15 MB.",
  notScanned: "Tento soubor nelze stáhnout, dokud nebude zkontrolován.",
  rateLimited: "Během krátké doby bylo otevřeno příliš mnoho souborů. Počkejte minutu a zkuste to znovu.",
} satisfies Translation<typeof en>;
