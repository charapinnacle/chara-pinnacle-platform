import { BRAND_NAME } from "@/lib/brand";
import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./response-decisions";

export default {
  verbs: { shortlisted: "Dodaj do krótkiej listy", selected: "Wybierz", declined: "Odrzuć" },
  verbWithPartner: {
    shortlisted: (partner: string) => `Dodaj partnera ${partner} do krótkiej listy`,
    selected: (partner: string) => `Wybierz partnera ${partner}`,
    declined: (partner: string) => `Odrzuć partnera ${partner}`,
  },
  titles: {
    shortlisted: (partner: string) => `Dodać partnera ${partner} do krótkiej listy?`,
    selected: (partner: string) => `Wybrać partnera ${partner}?`,
    declined: (partner: string) => `Odrzucić odpowiedź partnera ${partner}?`,
  },
  done: { shortlisted: "Odpowiedź dodana do krótkiej listy", selected: "Partner wybrany", declined: "Odpowiedź odrzucona" },
  confirm: {
    shortlisted: (partner: string) =>
      `Partner ${partner} dowie się, że dodano go do krótkiej listy, i zobaczy nazwę twojej firmy. Później możesz go wybrać albo odrzucić.`,
    selected: (partner: string) =>
      `Partner ${partner} dowie się, że został wybrany, i będzie mógł zgłaszać kandydatów do tego zapotrzebowania. Wybór jest ostateczny.`,
    declined: (partner: string) => `Partner ${partner} dowie się, że jego odpowiedź została odrzucona. Odrzucenie jest ostateczne.`,
  },
  notAPartyAgreement: `${BRAND_NAME} nie jest stroną twojej umowy ani żadnej płatności z tym partnerem.`,
  allowSubmissions: "Zezwól na zgłoszenia kandydatów",
  closeSubmissions: "Zamknij zgłoszenia kandydatów",
  allowSubmissionsFrom: (partner: string) => `Zezwól partnerowi ${partner} na zgłoszenia kandydatów`,
  closeSubmissionsFor: (partner: string) => `Zamknij zgłoszenia kandydatów dla partnera ${partner}`,
  submissionsAllowed: "Zgłoszenia kandydatów dozwolone",
  submissionsClosed: "Zgłoszenia kandydatów zamknięte",
  submissionsNotChanged: "Nie zmieniono ustawienia zgłoszeń kandydatów",
  decisionNotSaved: "Nie zapisano decyzji",
  noteLabel: "Notatka dla partnera",
  noteDescription: (count: string) => `Opcjonalnie. Tę notatkę zobaczy tylko partner. ${count}.`,
  cancel: "Anuluj",
  withdraw: "Wycofaj odpowiedź",
  withdrawTitle: "Wycofać tę odpowiedź?",
  withdrawText:
    "Pracodawca zobaczy, że ją wycofano. To ostateczne: odpowiedź nadal wlicza się do odpowiedzi z tego miesiąca, a twoja firma nie będzie mogła ponownie odpowiedzieć na to zlecenie rekrutacyjne.",
  reasonLabel: "Powód (opcjonalnie)",
  reasonDescription: (count: string) => `Pracodawca przeczyta powód. ${count}.`,
  notWithdrawn: "Nie wycofano odpowiedzi",
  withdrawn: "Odpowiedź wycofana",
  toleranceHeading: "Ilu pracowników mogą zaoferować partnerzy",
  toleranceText: (maximum: number) =>
    `Partnerzy mogą teraz zaoferować najwyżej ${formatCount(maximum, "pl")} ${plural("pl", maximum, { one: "pracownika", few: "pracowników", many: "pracowników", other: "pracownika" })}. Zezwól na kilka procent więcej, niż potrzebujesz, jeśli partner może zaoferować dodatkowych pracowników na wypadek rezygnacji.`,
  toleranceLabel: "Procent ponad liczbę potrzebnych pracowników",
  toleranceDescription: "Liczba całkowita od 0 do 100.",
  saveTolerance: "Zapisz tolerancję",
  toleranceNotSaved: "Nie zapisano tolerancji",
  toleranceSaved: "Tolerancja zapisana",
  nothingChanged: "Nic się nie zmieniło",
  eligibilityNotChecked: "Nie udało się sprawdzić, czy twoja firma może odpowiedzieć",
} satisfies Translation<typeof en>;
