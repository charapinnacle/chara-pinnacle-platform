import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The copy of an open workforce requirement into draft vacancies (FR-M1 AC10): the button, its question and its toast.
export const requirementVacancyTexts = defineMessages({
  en: {
    button: "Create vacancies for direct applications",
    failure: "The vacancies were not created",
    created: (count: number) =>
      `${formatCount(count, "en")} draft ${plural("en", count, { one: "vacancy", other: "vacancies" })} created. Check and publish each one.`,
    askTitle: "Create more vacancies?",
    more: (linked: number, occupations: number) =>
      `This requirement already has ${formatCount(linked, "en")} linked ${plural("en", linked, { one: "vacancy", other: "vacancies" })}. ${formatCount(occupations, "en")} draft ${plural("en", occupations, { one: "vacancy", other: "vacancies" })} will be added, one per occupation.`,
    cancel: "Cancel",
    create: "Create vacancies",
  },
  lt: {
    button: "Kurti darbo skelbimus tiesioginėms paraiškoms",
    failure: "Darbo skelbimai nesukurti",
    created: (count: number) => `Sukurta darbo skelbimų juodraščių: ${formatCount(count, "lt")}. Patikrinkite ir paskelbkite kiekvieną.`,
    askTitle: "Sukurti daugiau darbo skelbimų?",
    more: (linked: number, occupations: number) =>
      `Šis poreikis jau turi susietų darbo skelbimų: ${formatCount(linked, "lt")}. Bus pridėta juodraščių: ${formatCount(occupations, "lt")}, po vieną kiekvienai profesijai.`,
    cancel: "Atšaukti",
    create: "Kurti darbo skelbimus",
  },
  ar: {
    button: "إنشاء وظائف للتقديم المباشر",
    failure: "لم تُنشأ الوظائف",
    created: (count: number) => `تم إنشاء مسودات وظائف عددها ${formatCount(count, "ar")}. راجع كل واحدة منها وانشرها.`,
    askTitle: "إنشاء مزيد من الوظائف؟",
    more: (linked: number, occupations: number) =>
      `لطلب الاحتياج هذا وظائف مرتبطة عددها ${formatCount(linked, "ar")}. ستُضاف مسودات وظائف عددها ${formatCount(occupations, "ar")}، واحدة لكل مهنة.`,
    cancel: "إلغاء",
    create: "إنشاء الوظائف",
  },
  pl: {
    button: "Utwórz oferty pracy do bezpośrednich aplikacji",
    failure: "Oferty pracy nie zostały utworzone",
    created: (count: number) => `Utworzone szkice ofert pracy: ${formatCount(count, "pl")}. Sprawdź i opublikuj każdy z nich.`,
    askTitle: "Utworzyć więcej ofert pracy?",
    more: (linked: number, occupations: number) =>
      `To zapotrzebowanie ma już powiązane oferty pracy: ${formatCount(linked, "pl")}. Zostaną dodane szkice ofert: ${formatCount(occupations, "pl")}, po jednym na zawód.`,
    cancel: "Anuluj",
    create: "Utwórz oferty pracy",
  },
  cs: {
    button: "Vytvořit nabídky práce pro přímé žádosti",
    failure: "Nabídky práce nebyly vytvořeny",
    created: (count: number) => `Vytvořené koncepty nabídek práce: ${formatCount(count, "cs")}. Každý zkontrolujte a zveřejněte.`,
    askTitle: "Vytvořit další nabídky práce?",
    more: (linked: number, occupations: number) =>
      `Tento požadavek už má propojené nabídky práce: ${formatCount(linked, "cs")}. Přibudou koncepty nabídek: ${formatCount(occupations, "cs")}, jeden na každou profesi.`,
    cancel: "Zrušit",
    create: "Vytvořit nabídky práce",
  },
  de: {
    button: "Stellen für Direktbewerbungen erstellen",
    failure: "Die Stellen wurden nicht erstellt",
    created: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Stellenentwurf", other: "Stellenentwürfe" })} erstellt. Prüfen und veröffentlichen Sie jeden einzeln.`,
    askTitle: "Weitere Stellen erstellen?",
    more: (linked: number, occupations: number) =>
      `Dieser Bedarf hat bereits ${formatCount(linked, "de")} verknüpfte ${plural("de", linked, { one: "Stelle", other: "Stellen" })}. ${plural("de", occupations, { one: `${formatCount(occupations, "de")} Stellenentwurf wird`, other: `${formatCount(occupations, "de")} Stellenentwürfe werden` })} hinzugefügt, einer pro Beruf.`,
    cancel: "Abbrechen",
    create: "Stellen erstellen",
  },
});
