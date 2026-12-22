import { defineMessages } from "@/lib/i18n/messages";

// What the applicant actions and the export answer when they refuse, and the header row of the exported CSV file.
export const applicantsActionMessages = defineMessages({
  en: {
    notFound: "This applicant could not be found.",
    notes: {
      readOnly: "Your organisation has no active paid plan, so notes cannot be added.",
      suspended: "Your organisation is suspended, so notes cannot be added.",
      invalid: "The note could not be saved. Check it and try again.",
      rateLimited: "Too many changes were made today. Try again tomorrow.",
    },
    documents: {
      unavailable: "This document is no longer available.",
      notScanned: "This file is still being checked and cannot be opened yet.",
    },
    stages: {
      alreadyMoved: "This applicant was already moved. Reload to see the current stage",
      suspended: "Your organisation is suspended, so stages cannot be changed.",
      readOnly: "Your organisation has no active paid plan, so stages cannot be changed.",
      noShortlisting: "Your plan does not include shortlisting.",
      noteTooLong: "The note is too long.",
      notAllowedFrom: (stage: string) => `Not allowed from ${stage}`,
      notAllowedFromCurrent: "Not allowed from its current stage",
    },
    export: {
      notFound: "Not found",
      notInPlan: "Your plan does not include the CSV export.",
      tooManyRows: "There are too many applicants to export at once. Filter by stage.",
    },
    csvHeader: ["Candidate", "Stage", "Applied", "Completeness (%)", "Documents"],
  },
  lt: {
    notFound: "Šio kandidato rasti nepavyko.",
    notes: {
      readOnly: "Jūsų organizacija neturi aktyvaus mokamo plano, todėl pastabų pridėti negalima.",
      suspended: "Jūsų organizacijos veikla sustabdyta, todėl pastabų pridėti negalima.",
      invalid: "Pastabos išsaugoti nepavyko. Patikrinkite ją ir bandykite dar kartą.",
      rateLimited: "Šiandien atlikta per daug pakeitimų. Bandykite dar kartą rytoj.",
    },
    documents: {
      unavailable: "Šis dokumentas nebepasiekiamas.",
      notScanned: "Šis failas dar tikrinamas, todėl jo kol kas atidaryti negalima.",
    },
    stages: {
      alreadyMoved: "Šis kandidatas jau perkeltas. Įkelkite puslapį iš naujo, kad matytumėte dabartinį etapą",
      suspended: "Jūsų organizacijos veikla sustabdyta, todėl etapų keisti negalima.",
      readOnly: "Jūsų organizacija neturi aktyvaus mokamo plano, todėl etapų keisti negalima.",
      noShortlisting: "Jūsų planas neapima trumpojo sąrašo.",
      noteTooLong: "Pastaba per ilga.",
      notAllowedFrom: (stage: string) => `Neleidžiama iš etapo „${stage}“`,
      notAllowedFromCurrent: "Neleidžiama iš dabartinio etapo",
    },
    export: {
      notFound: "Nerasta",
      notInPlan: "Jūsų planas neapima CSV eksporto.",
      tooManyRows: "Per daug kandidatų, kad būtų galima eksportuoti iš karto. Filtruokite pagal etapą.",
    },
    csvHeader: ["Kandidatas", "Etapas", "Pateikta", "Užpildymas (%)", "Dokumentai"],
  },
  ar: {
    notFound: "تعذّر العثور على هذا المتقدم.",
    notes: {
      readOnly: "ليس لدى مؤسستك باقة مدفوعة نشطة، لذا لا يمكن إضافة ملاحظات.",
      suspended: "مؤسستك معلّقة، لذا لا يمكن إضافة ملاحظات.",
      invalid: "تعذّر حفظ الملاحظة. تحقق منها وحاول مرة أخرى.",
      rateLimited: "أُجريت تغييرات كثيرة جدًا اليوم. حاول مرة أخرى غدًا.",
    },
    documents: {
      unavailable: "لم يعد هذا المستند متاحًا.",
      notScanned: "لا يزال هذا الملف قيد الفحص ولا يمكن فتحه بعد.",
    },
    stages: {
      alreadyMoved: "تم نقل هذا المتقدم بالفعل. أعد تحميل الصفحة لرؤية المرحلة الحالية",
      suspended: "مؤسستك معلّقة، لذا لا يمكن تغيير المراحل.",
      readOnly: "ليس لدى مؤسستك باقة مدفوعة نشطة، لذا لا يمكن تغيير المراحل.",
      noShortlisting: "باقتك لا تشمل القائمة المختصرة.",
      noteTooLong: "الملاحظة طويلة جدًا.",
      notAllowedFrom: (stage: string) => `غير مسموح من مرحلة «${stage}»`,
      notAllowedFromCurrent: "غير مسموح من مرحلته الحالية",
    },
    export: {
      notFound: "غير موجود",
      notInPlan: "باقتك لا تشمل التصدير بصيغة CSV.",
      tooManyRows: "عدد المتقدمين كبير جدًا لتصديرهم دفعة واحدة. صفِّ النتائج حسب المرحلة.",
    },
    csvHeader: ["المرشح", "المرحلة", "تاريخ التقديم", "اكتمال الملف (%)", "المستندات"],
  },
  pl: {
    notFound: "Nie znaleziono tego kandydata.",
    notes: {
      readOnly: "Twoja organizacja nie ma aktywnego płatnego planu, więc nie można dodawać notatek.",
      suspended: "Twoja organizacja jest zawieszona, więc nie można dodawać notatek.",
      invalid: "Nie udało się zapisać notatki. Sprawdź ją i spróbuj ponownie.",
      rateLimited: "Dzisiaj wprowadzono zbyt wiele zmian. Spróbuj ponownie jutro.",
    },
    documents: {
      unavailable: "Ten dokument nie jest już dostępny.",
      notScanned: "Ten plik jest jeszcze sprawdzany i nie można go jeszcze otworzyć.",
    },
    stages: {
      alreadyMoved: "Ten kandydat został już przeniesiony. Odśwież stronę, aby zobaczyć bieżący etap",
      suspended: "Twoja organizacja jest zawieszona, więc nie można zmieniać etapów.",
      readOnly: "Twoja organizacja nie ma aktywnego płatnego planu, więc nie można zmieniać etapów.",
      noShortlisting: "Twój plan nie obejmuje krótkiej listy.",
      noteTooLong: "Notatka jest za długa.",
      notAllowedFrom: (stage: string) => `Niedozwolone z etapu „${stage}”`,
      notAllowedFromCurrent: "Niedozwolone z bieżącego etapu",
    },
    export: {
      notFound: "Nie znaleziono",
      notInPlan: "Twój plan nie obejmuje eksportu do CSV.",
      tooManyRows: "Jest zbyt wielu kandydatów, aby wyeksportować ich jednocześnie. Filtruj według etapu.",
    },
    csvHeader: ["Kandydat", "Etap", "Data aplikacji", "Kompletność (%)", "Dokumenty"],
  },
  cs: {
    notFound: "Tohoto uchazeče se nepodařilo najít.",
    notes: {
      readOnly: "Vaše organizace nemá aktivní placený tarif, proto nelze přidávat poznámky.",
      suspended: "Vaše organizace je pozastavena, proto nelze přidávat poznámky.",
      invalid: "Poznámku se nepodařilo uložit. Zkontrolujte ji a zkuste to znovu.",
      rateLimited: "Dnes bylo provedeno příliš mnoho změn. Zkuste to znovu zítra.",
    },
    documents: {
      unavailable: "Tento dokument již není k dispozici.",
      notScanned: "Tento soubor se ještě kontroluje a zatím jej nelze otevřít.",
    },
    stages: {
      alreadyMoved: "Tento uchazeč již byl přesunut. Načtěte stránku znovu, abyste viděli aktuální fázi",
      suspended: "Vaše organizace je pozastavena, proto nelze měnit fáze.",
      readOnly: "Vaše organizace nemá aktivní placený tarif, proto nelze měnit fáze.",
      noShortlisting: "Váš tarif nezahrnuje užší výběr.",
      noteTooLong: "Poznámka je příliš dlouhá.",
      notAllowedFrom: (stage: string) => `Z fáze „${stage}“ není povoleno`,
      notAllowedFromCurrent: "Z aktuální fáze není povoleno",
    },
    export: {
      notFound: "Nenalezeno",
      notInPlan: "Váš tarif nezahrnuje export do CSV.",
      tooManyRows: "Uchazečů je příliš mnoho na jednorázový export. Filtrujte podle fáze.",
    },
    csvHeader: ["Kandidát", "Fáze", "Datum žádosti", "Úplnost (%)", "Dokumenty"],
  },
  de: {
    notFound: "Dieser Bewerber wurde nicht gefunden.",
    notes: {
      readOnly: "Ihre Organisation hat keinen aktiven kostenpflichtigen Tarif, daher können keine Notizen hinzugefügt werden.",
      suspended: "Ihre Organisation ist gesperrt, daher können keine Notizen hinzugefügt werden.",
      invalid: "Die Notiz konnte nicht gespeichert werden. Prüfen Sie sie und versuchen Sie es erneut.",
      rateLimited: "Heute wurden zu viele Änderungen vorgenommen. Versuchen Sie es morgen erneut.",
    },
    documents: {
      unavailable: "Dieses Dokument ist nicht mehr verfügbar.",
      notScanned: "Diese Datei wird noch geprüft und kann noch nicht geöffnet werden.",
    },
    stages: {
      alreadyMoved: "Dieser Bewerber wurde bereits verschoben. Laden Sie die Seite neu, um die aktuelle Phase zu sehen",
      suspended: "Ihre Organisation ist gesperrt, daher können keine Phasen geändert werden.",
      readOnly: "Ihre Organisation hat keinen aktiven kostenpflichtigen Tarif, daher können keine Phasen geändert werden.",
      noShortlisting: "Ihr Tarif umfasst die engere Wahl nicht.",
      noteTooLong: "Die Notiz ist zu lang.",
      notAllowedFrom: (stage: string) => `Aus „${stage}“ nicht erlaubt`,
      notAllowedFromCurrent: "Aus der aktuellen Phase nicht erlaubt",
    },
    export: {
      notFound: "Nicht gefunden",
      notInPlan: "Ihr Tarif umfasst den CSV-Export nicht.",
      tooManyRows: "Es gibt zu viele Bewerber für einen einzigen Export. Filtern Sie nach Phase.",
    },
    csvHeader: ["Kandidat", "Phase", "Beworben am", "Vollständigkeit (%)", "Dokumente"],
  },
});
