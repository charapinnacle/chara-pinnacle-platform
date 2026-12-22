import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-response";

export default {
  capacityRequired: "Zadejte počet pracovníků, které můžete poskytnout.",
  availableFromRequired: "Zadejte datum, od kterého můžete poskytnout pracovníky.",
  availableFromPast: "Datum nemůže být v minulosti.",
  validDate: "Vyberte platné datum.",
  feeModelRequired: "Vyberte model poplatku.",
  currencyRequired: "Vyberte měnu ze seznamu.",
  feeModelForKind: "Vyberte jeden z modelů poplatků nabízených zde.",
  amountRequired: "Zadejte částku.",
  amountFormat: "Zadejte částku větší než 0 s nejvýše 2 desetinnými místy za tečkou, například 1500 nebo 1500.50.",
  amountTooHigh: "Částka nemůže být vyšší než 9 999 999,99.",
  percentRange: "Zadejte procento větší než 0 a nejvýše 100, například 12.5.",
  levelNeedsLanguage: "Vyberte jazyk této úrovně.",
  levelRange: "Vyberte úroveň od A1 do C2.",
  yearsRange: "Zadejte počet let od 0 do 50.",
  daysRange: "Zadejte počet dní od 0 do 365.",
  leadWeeksRange: "Zadejte počet týdnů od 1 do 104.",
  assignmentWeeksRange: "Zadejte počet týdnů od 1 do 260.",
  termRequired: {
    guaranteeDays: "Zadejte záruční dobu ve dnech, 0, pokud žádná není.",
    assignmentWeeks: "Zadejte, kolik týdnů přidělení trvá.",
  },
  tooLong: {
    timeline: (max: number) => `Časový plán může mít nejvýše ${formatCount(max, "cs")} znaků.`,
    certificates: (max: number) => `Certifikáty a testy mohou mít nejvýše ${formatCount(max, "cs")} znaků.`,
    notes: (max: number) => `Poznámky mohou mít nejvýše ${formatCount(max, "cs")} znaků.`,
    reason: (max: number) => `Důvod může mít nejvýše ${formatCount(max, "cs")} znaků.`,
    note: (max: number) => `Poznámka může mít nejvýše ${formatCount(max, "cs")} znaků.`,
  },
  documentTooLarge: "Vyberte soubor PDF o velikosti nejvýše 15 MB.",
  documentNotPdf: "Vyberte soubor PDF.",
  documentName: "Přejmenujte soubor na 5 až 120 znaků s koncovkou .pdf a bez lomítek.",
} satisfies Translation<typeof en>;
