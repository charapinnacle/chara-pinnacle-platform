import { defineMessages } from "@/lib/i18n/messages";

// The name of each stage of an application, as the candidate, the employer and the console show it, the name shown for
// a candidate who has deleted their account, and the filter of a list by stage. "Not selected" is what everyone reads for
// the stored value rejected.
export const applicationStageMessages = defineMessages({
  en: {
    status: {
      applied: "Applied",
      viewed: "Viewed",
      shortlisted: "Shortlisted",
      interview: "Interview",
      offer: "Offer",
      hired: "Hired",
      rejected: "Not selected",
      withdrawn: "Withdrawn",
    },
    formerCandidate: "Former candidate",
    filter: { label: "Filter by stage", all: "All stages", apply: "Apply filter" },
  },
  lt: {
    status: {
      applied: "Pateikta",
      viewed: "Peržiūrėta",
      shortlisted: "Trumpajame sąraše",
      interview: "Pokalbis",
      offer: "Pasiūlymas",
      hired: "Įdarbinta",
      rejected: "Neatrinkta",
      withdrawn: "Atsiimta",
    },
    formerCandidate: "Buvęs kandidatas",
    filter: { label: "Filtruoti pagal etapą", all: "Visi etapai", apply: "Taikyti filtrą" },
  },
  ar: {
    status: {
      applied: "تم التقديم",
      viewed: "تمت المشاهدة",
      shortlisted: "في القائمة المختصرة",
      interview: "مقابلة",
      offer: "عرض عمل",
      hired: "تم التوظيف",
      rejected: "لم يتم الاختيار",
      withdrawn: "تم السحب",
    },
    formerCandidate: "مرشح سابق",
    filter: { label: "التصفية حسب المرحلة", all: "كل المراحل", apply: "تطبيق التصفية" },
  },
  pl: {
    status: {
      applied: "Wysłana",
      viewed: "Wyświetlona",
      shortlisted: "Na krótkiej liście",
      interview: "Rozmowa kwalifikacyjna",
      offer: "Oferta",
      hired: "Zatrudnienie",
      rejected: "Nie wybrano",
      withdrawn: "Wycofana",
    },
    formerCandidate: "Były kandydat",
    filter: { label: "Filtruj według etapu", all: "Wszystkie etapy", apply: "Zastosuj filtr" },
  },
  cs: {
    status: {
      applied: "Odeslaná",
      viewed: "Zobrazená",
      shortlisted: "V užším výběru",
      interview: "Pohovor",
      offer: "Nabídka",
      hired: "Přijetí",
      rejected: "Nevybráno",
      withdrawn: "Stažená",
    },
    formerCandidate: "Bývalý uchazeč",
    filter: { label: "Filtrovat podle fáze", all: "Všechny fáze", apply: "Použít filtr" },
  },
  de: {
    status: {
      applied: "Beworben",
      viewed: "Angesehen",
      shortlisted: "In der engeren Wahl",
      interview: "Vorstellungsgespräch",
      offer: "Angebot",
      hired: "Eingestellt",
      rejected: "Nicht ausgewählt",
      withdrawn: "Zurückgezogen",
    },
    formerCandidate: "Ehemaliger Bewerber",
    filter: { label: "Nach Phase filtern", all: "Alle Phasen", apply: "Filter anwenden" },
  },
});
