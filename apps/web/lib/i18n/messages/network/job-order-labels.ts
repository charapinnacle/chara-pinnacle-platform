import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// The words of a job order that the job order pages, the eligibility panel and the partner's lists share: the employer that
// withholds its name, the number of responses, why a partner sees only the title, and the count of the list.
export const jobOrderLabels = defineMessages({
  en: {
    companyNotNamed: "Company not named",
    fewerThanResponses: (count: number) => `Fewer than ${formatCount(count, "en")} responses`,
    responses: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "response", other: "responses" })}`,
    reasons: {
      servedCountryMissing: (country: string) => `Add ${country} to the countries you serve to see this job order.`,
      editCountries: "Edit the countries you serve",
      occupationMissing: "List one of the occupations of this job order in your workforce profile to see it.",
      editOccupations: "Edit the occupations you list",
      planRequired: "Job orders are shown in full on a paid partner plan.",
      choosePlan: "Choose a plan",
    },
    shown: (count: number) => `${formatCount(count, "en")} ${plural("en", count, { one: "job order", other: "job orders" })} shown`,
    shownMore: (count: number) =>
      `${formatCount(count, "en")} ${plural("en", count, { one: "job order", other: "job orders" })} shown, more on the next page`,
  },
  lt: {
    companyNotNamed: "Įmonė nenurodyta",
    fewerThanResponses: (count: number) => `Atsakymų: mažiau nei ${formatCount(count, "lt")}`,
    responses: (count: number) =>
      `${formatCount(count, "lt")} ${plural("lt", count, { one: "atsakymas", few: "atsakymai", many: "atsakymo", other: "atsakymų" })}`,
    reasons: {
      servedCountryMissing: (country: string) => `Kad matytumėte šį darbo užsakymą, įtraukite šią šalį į aptarnaujamų šalių sąrašą: ${country}.`,
      editCountries: "Redaguoti aptarnaujamas šalis",
      occupationMissing: "Kad matytumėte šį darbo užsakymą, įtraukite vieną iš jo profesijų į savo darbo jėgos profilį.",
      editOccupations: "Redaguoti nurodytas profesijas",
      planRequired: "Visa darbo užsakymų informacija rodoma su mokamu partnerio planu.",
      choosePlan: "Pasirinkti planą",
    },
    shown: (count: number) => `Rodoma darbo užsakymų: ${formatCount(count, "lt")}`,
    shownMore: (count: number) => `Rodoma darbo užsakymų: ${formatCount(count, "lt")}, daugiau kitame puslapyje`,
  },
  ar: {
    companyNotNamed: "شركة لم يُذكر اسمها",
    fewerThanResponses: (count: number) =>
      `أقل من ${formatCount(count, "ar")} ${plural("ar", count, { one: "عرض", two: "عرض", few: "عروض", many: "عرضًا", other: "عرض" })}`,
    responses: (count: number) =>
      plural("ar", count, {
        zero: `${formatCount(count, "ar")} عرض`,
        one: "عرض واحد",
        two: "عرضان",
        few: `${formatCount(count, "ar")} عروض`,
        many: `${formatCount(count, "ar")} عرضًا`,
        other: `${formatCount(count, "ar")} عرض`,
      }),
    reasons: {
      servedCountryMissing: (country: string) => `أضف ${country} إلى الدول التي تخدمها لرؤية طلب العمالة هذا.`,
      editCountries: "تعديل الدول التي تخدمها",
      occupationMissing: "أضف إحدى مهن طلب العمالة هذا إلى ملف القوى العاملة لديك لرؤيته.",
      editOccupations: "تعديل المهن التي تقدمها",
      planRequired: "تُعرض طلبات العمالة كاملة في باقة الشريك المدفوعة.",
      choosePlan: "اختر باقة",
    },
    shown: (count: number) => `طلبات العمالة المعروضة: ${formatCount(count, "ar")}`,
    shownMore: (count: number) => `طلبات العمالة المعروضة: ${formatCount(count, "ar")}، والمزيد في الصفحة التالية`,
  },
  pl: {
    companyNotNamed: "Firma nieujawniona",
    fewerThanResponses: (count: number) => `Odpowiedzi: mniej niż ${formatCount(count, "pl")}`,
    responses: (count: number) =>
      `${formatCount(count, "pl")} ${plural("pl", count, { one: "odpowiedź", few: "odpowiedzi", many: "odpowiedzi", other: "odpowiedzi" })}`,
    reasons: {
      servedCountryMissing: (country: string) => `Aby zobaczyć to zlecenie rekrutacyjne, dodaj ten kraj do obsługiwanych krajów: ${country}.`,
      editCountries: "Edytuj obsługiwane kraje",
      occupationMissing: "Aby zobaczyć to zlecenie rekrutacyjne, dodaj jeden z jego zawodów do swojego profilu kadrowego.",
      editOccupations: "Edytuj wymienione zawody",
      planRequired: "Pełne zlecenia rekrutacyjne są widoczne w płatnym planie partnera.",
      choosePlan: "Wybierz plan",
    },
    shown: (count: number) => `Wyświetlone zlecenia rekrutacyjne: ${formatCount(count, "pl")}`,
    shownMore: (count: number) => `Wyświetlone zlecenia rekrutacyjne: ${formatCount(count, "pl")}, więcej na następnej stronie`,
  },
  cs: {
    companyNotNamed: "Společnost neuvedena",
    fewerThanResponses: (count: number) => `Nabídky: méně než ${formatCount(count, "cs")}`,
    responses: (count: number) =>
      `${formatCount(count, "cs")} ${plural("cs", count, { one: "nabídka", few: "nabídky", many: "nabídky", other: "nabídek" })}`,
    reasons: {
      servedCountryMissing: (country: string) => `Chcete-li tuto náborovou zakázku vidět, přidejte tuto zemi mezi obsluhované země: ${country}.`,
      editCountries: "Upravit obsluhované země",
      occupationMissing: "Chcete-li tuto náborovou zakázku vidět, uveďte jednu z jejích profesí ve svém profilu pracovní síly.",
      editOccupations: "Upravit uvedené profese",
      planRequired: "Náborové zakázky se v plném rozsahu zobrazují v placeném tarifu pro partnery.",
      choosePlan: "Vybrat tarif",
    },
    shown: (count: number) => `Zobrazené náborové zakázky: ${formatCount(count, "cs")}`,
    shownMore: (count: number) => `Zobrazené náborové zakázky: ${formatCount(count, "cs")}, další na následující stránce`,
  },
  de: {
    companyNotNamed: "Unternehmen nicht genannt",
    fewerThanResponses: (count: number) => `Weniger als ${formatCount(count, "de")} Angebote`,
    responses: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Angebot", other: "Angebote" })}`,
    reasons: {
      servedCountryMissing: (country: string) => `Fügen Sie ${country} zu den Ländern hinzu, die Sie bedienen, um diesen Personalauftrag zu sehen.`,
      editCountries: "Bediente Länder bearbeiten",
      occupationMissing: "Nehmen Sie einen der Berufe dieses Personalauftrags in Ihr Personalprofil auf, um ihn zu sehen.",
      editOccupations: "Angegebene Berufe bearbeiten",
      planRequired: "Personalaufträge werden mit einem kostenpflichtigen Partner-Tarif vollständig angezeigt.",
      choosePlan: "Tarif wählen",
    },
    shown: (count: number) => `${formatCount(count, "de")} ${plural("de", count, { one: "Personalauftrag", other: "Personalaufträge" })} angezeigt`,
    shownMore: (count: number) =>
      `${formatCount(count, "de")} ${plural("de", count, { one: "Personalauftrag", other: "Personalaufträge" })} angezeigt, weitere auf der nächsten Seite`,
  },
});
