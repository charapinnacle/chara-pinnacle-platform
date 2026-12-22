import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./direct-hiring-rules";

export default {
  title: "Zasady zatrudniania bezpośredniego",
  intro:
    "Dla każdego kraju pochodzenia, a opcjonalnie także kraju docelowego, określa, czy pracodawcy mogą zatrudniać pracowników bezpośrednio, potrzebują licencjonowanego partnera, czy nie mogą zatrudniać bezpośrednio. Kraj pochodzenia to kraj, w którym pracownik obecnie mieszka. Kraj bez reguły pozwala na zatrudnianie bezpośrednie z ogólną informacją z ustawień platformy. Ustalaj reguły dopiero po analizie prawnej; kanały partnerskie pozostają dostępne niezależnie od reguły.",
  rules: {
    allowed: "Zatrudnianie bezpośrednie dozwolone",
    licensed_partner_required: "Wymagany licencjonowany partner",
    blocked: "Zatrudnianie bezpośrednie zablokowane",
  },
  allDestinations: "Wszystkie kraje docelowe",
  list: {
    title: "Reguły",
    description:
      "Jedna reguła na kraj pochodzenia i kraj docelowy. Reguła dla jednego kraju docelowego ma pierwszeństwo przed regułą dla wszystkich krajów docelowych tego samego kraju pochodzenia.",
    empty: "Brak reguł, zatrudnianie bezpośrednie jest dozwolone z ogólną informacją",
    columns: ["Kraje", "Reguła", "Informacja", "Opinia prawna", "Ostatnia zmiana", "Działania"],
    toDestination: (destination: string) => `Cel: ${destination}`,
    changedToday: "Ostatnia zmiana dzisiaj",
    changedDaysAgo: (days: number) =>
      `Ostatnia zmiana ${formatCount(days, "pl")} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} temu`,
    by: (name: string) => `, autor: ${name}`,
    reviewDue: "Wymaga przeglądu",
  },
  dialog: {
    failure: "Reguła nie została zapisana",
    edit: (pair: string) => `Edytuj<sr> regułę: ${pair}</sr>`,
    editTitle: (pair: string) => `Edytuj regułę: ${pair}`,
    add: "Dodaj regułę",
    addTitle: "Nowa reguła",
    intro:
      "Ustalaj regułę dopiero po analizie prawnej. Informacja jest pokazywana pracodawcom i pracownikom; sygnaturę opinii prawnej widzą tylko administratorzy. To nie jest porada prawna dla nikogo.",
    sourceCountry: "Kraj pochodzenia",
    destination: "Cel",
    destinationCountry: "Kraj docelowy",
    sourceHint: "Kraj, w którym pracownik obecnie mieszka, nigdy obywatelstwo.",
    chooseCountry: "Wybierz kraj",
    noCountry: "Brak pasującego kraju",
    destinationHint: "Pozostaw „Wszystkie kraje docelowe” dla reguły obowiązującej w każdym kraju pracy.",
    rule: "Reguła",
    chooseRule: "Wybierz regułę",
    notice: "Informacja",
    noticeHint: (min: number, max: number) =>
      `Wyświetlana tam, gdzie obowiązuje reguła. Od ${min} do ${formatCount(max, "pl")} znaków, jeden akapit.`,
    reference: "Sygnatura opinii prawnej",
    referenceHint: (max: number) => `Wymagane. Opinia, na której opiera się ta reguła, od 1 do ${max} znaków.`,
    save: "Zapisz regułę",
    saved: "Reguła została zapisana",
  },
  remove: {
    button: (pair: string) => `Usuń<sr> regułę: ${pair}</sr>`,
    title: (pair: string) => `Usuń regułę: ${pair}`,
    failure: "Reguła nie została usunięta",
    done: "Reguła została usunięta",
    submit: "Usuń regułę",
    consequencePair: (source: string, destination: string) =>
      `Kraj pochodzenia: ${source}. Kraj docelowy: ${destination}. Po usunięciu tej reguły obowiązuje reguła kraju pochodzenia dla wszystkich krajów docelowych, a jeśli jej nie ma – ustawienie domyślne: zatrudnianie bezpośrednie dozwolone z ogólną informacją.`,
    consequenceSource: (source: string) =>
      `Kraj pochodzenia: ${source}. Wraca ustawienie domyślne: zatrudnianie bezpośrednie dozwolone z ogólną informacją, z wyjątkiem krajów docelowych, dla których pozostaje osobna reguła.`,
  },
  history: {
    title: "Zmiany",
    description: "Ostatnie 50 zmian, od najnowszych, z administratorem i powodem.",
    empty: "Brak zapisanych zmian",
    caption: "Zmiany zasad zatrudniania bezpośredniego, od najnowszych",
    columns: ["Czas", "Administrator", "Zmiana", "Powód"],
    formerAdministrator: "Były administrator",
    noneRecorded: "Nie zapisano",
    pair: (source: string, destination: string) => `${source} → ${destination}`,
    allDestinations: "wszystkie kraje docelowe",
    added: (pair: string, rule: string) => `Dodano ${pair}: ${rule}`,
    deleted: (pair: string, rule: string) => `Usunięto ${pair}: ${rule}`,
    changed: (pair: string, changes: string) => `Zmieniono ${pair}: ${changes}`,
    ruleChange: (from: string, to: string) => `reguła ${from} → ${to}`,
    noticeChange: "informacja",
    opinionChange: (from: string, to: string) => `opinia prawna ${from} → ${to}`,
    separator: "; ",
    changedARule: "Zmieniono regułę",
  },
} satisfies Translation<typeof en>;
