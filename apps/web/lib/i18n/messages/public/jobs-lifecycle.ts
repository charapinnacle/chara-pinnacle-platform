import { defineMessages, plural } from "@/lib/i18n/messages";

// The changes of status an employer can make to a vacancy, with their confirmations, and the notes about a vacancy open
// for long, applications still in progress and the city a vacancy needs before it is published.
export const jobLifecycleMessages = defineMessages({
  en: {
    publish: { label: "Publish", done: "The vacancy is published" },
    reopen: { label: "Reopen", done: "The vacancy is open again" },
    pause: { label: "Pause", done: "The vacancy is paused" },
    close: {
      label: "Close",
      done: "The vacancy is closed",
      confirm: {
        title: "Close this vacancy?",
        body: "It leaves the public pages at once and takes no new applications. You can reopen it later.",
        button: "Close vacancy",
      },
    },
    fill: {
      label: "Mark as filled",
      done: "The vacancy is marked as filled",
      confirm: {
        title: "Mark this vacancy as filled?",
        body: "This is final. A filled vacancy cannot be changed again, and it leaves the public pages at once.",
        button: "Mark as filled",
      },
    },
    staleOpen: (days: number) => `Open for more than ${days} days`,
    inProgress: (count: number) =>
      plural("en", count, { one: "1 application is still in progress", other: `${count} applications are still in progress` }),
    cityBeforePublishing: "Enter the city before publishing.",
    cityOfVacancy: "Enter the city of the vacancy.",
  },
  lt: {
    publish: { label: "Paskelbti", done: "Darbo skelbimas paskelbtas" },
    reopen: { label: "Atnaujinti", done: "Darbo skelbimas vėl aktyvus" },
    pause: { label: "Pristabdyti", done: "Darbo skelbimas pristabdytas" },
    close: {
      label: "Uždaryti",
      done: "Darbo skelbimas uždarytas",
      confirm: {
        title: "Uždaryti šį darbo skelbimą?",
        body: "Jis iš karto dingsta iš viešų puslapių ir nebepriima naujų paraiškų. Vėliau galėsite jį vėl atnaujinti.",
        button: "Uždaryti darbo skelbimą",
      },
    },
    fill: {
      label: "Pažymėti kaip užimtą",
      done: "Darbo skelbimas pažymėtas kaip užimtas",
      confirm: {
        title: "Pažymėti šį darbo skelbimą kaip užimtą?",
        body: "Tai galutinis veiksmas. Užimto darbo skelbimo nebegalima keisti, o iš viešų puslapių jis dingsta iš karto.",
        button: "Pažymėti kaip užimtą",
      },
    },
    staleOpen: (days: number) =>
      `Aktyvus ilgiau nei ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
    inProgress: (count: number) =>
      plural("lt", count, {
        one: `${count} paraiška dar nagrinėjama`,
        few: `${count} paraiškos dar nagrinėjamos`,
        many: `${count} paraiškos dar nagrinėjama`,
        other: `${count} paraiškų dar nagrinėjama`,
      }),
    cityBeforePublishing: "Prieš paskelbdami įveskite miestą.",
    cityOfVacancy: "Įveskite darbo skelbimo miestą.",
  },
  ar: {
    publish: { label: "نشر", done: "تم نشر الوظيفة" },
    reopen: { label: "إعادة فتح", done: "أصبحت الوظيفة مفتوحة مجددًا" },
    pause: { label: "إيقاف مؤقت", done: "تم إيقاف الوظيفة مؤقتًا" },
    close: {
      label: "إغلاق",
      done: "تم إغلاق الوظيفة",
      confirm: {
        title: "إغلاق هذه الوظيفة؟",
        body: "تُزال فورًا من الصفحات العامة ولا تستقبل طلبات توظيف جديدة. يمكنك إعادة فتحها لاحقًا.",
        button: "إغلاق الوظيفة",
      },
    },
    fill: {
      label: "تحديدها كمشغولة",
      done: "تم تحديد الوظيفة كمشغولة",
      confirm: {
        title: "تحديد هذه الوظيفة كمشغولة؟",
        body: "هذا الإجراء نهائي. لا يمكن تغيير الوظيفة المشغولة بعد ذلك، وتُزال فورًا من الصفحات العامة.",
        button: "تحديدها كمشغولة",
      },
    },
    staleOpen: (days: number) =>
      `مفتوحة منذ أكثر من ${plural("ar", days, { one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
    inProgress: (count: number) =>
      plural("ar", count, {
        one: "طلب توظيف واحد لا يزال قيد المعالجة",
        two: "طلبا توظيف لا يزالان قيد المعالجة",
        few: `${count} طلبات توظيف لا تزال قيد المعالجة`,
        many: `${count} طلب توظيف لا يزال قيد المعالجة`,
        other: `${count} طلب توظيف لا يزال قيد المعالجة`,
      }),
    cityBeforePublishing: "أدخل المدينة قبل النشر.",
    cityOfVacancy: "أدخل مدينة الوظيفة.",
  },
  pl: {
    publish: { label: "Opublikuj", done: "Oferta pracy została opublikowana" },
    reopen: { label: "Otwórz ponownie", done: "Oferta pracy jest ponownie otwarta" },
    pause: { label: "Wstrzymaj", done: "Oferta pracy została wstrzymana" },
    close: {
      label: "Zamknij",
      done: "Oferta pracy została zamknięta",
      confirm: {
        title: "Zamknąć tę ofertę pracy?",
        body: "Od razu znika ze stron publicznych i nie przyjmuje nowych aplikacji. Możesz ją później ponownie otworzyć.",
        button: "Zamknij ofertę",
      },
    },
    fill: {
      label: "Oznacz jako obsadzoną",
      done: "Oferta pracy została oznaczona jako obsadzona",
      confirm: {
        title: "Oznaczyć tę ofertę pracy jako obsadzoną?",
        body: "Tego nie można cofnąć. Obsadzonej oferty nie można już zmienić, a od razu znika ona ze stron publicznych.",
        button: "Oznacz jako obsadzoną",
      },
    },
    staleOpen: (days: number) =>
      `Otwarta dłużej niż ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
    inProgress: (count: number) =>
      plural("pl", count, {
        one: `${count} aplikacja jest nadal w toku`,
        few: `${count} aplikacje są nadal w toku`,
        many: `${count} aplikacji jest nadal w toku`,
        other: `${count} aplikacji jest nadal w toku`,
      }),
    cityBeforePublishing: "Przed publikacją wpisz miasto.",
    cityOfVacancy: "Wpisz miasto oferty pracy.",
  },
  cs: {
    publish: { label: "Zveřejnit", done: "Nabídka práce je zveřejněna" },
    reopen: { label: "Znovu otevřít", done: "Nabídka práce je znovu otevřená" },
    pause: { label: "Pozastavit", done: "Nabídka práce je pozastavená" },
    close: {
      label: "Uzavřít",
      done: "Nabídka práce je uzavřená",
      confirm: {
        title: "Uzavřít tuto nabídku práce?",
        body: "Okamžitě zmizí z veřejných stránek a nepřijímá nové žádosti. Později ji můžete znovu otevřít.",
        button: "Uzavřít nabídku",
      },
    },
    fill: {
      label: "Označit jako obsazenou",
      done: "Nabídka práce je označena jako obsazená",
      confirm: {
        title: "Označit tuto nabídku práce jako obsazenou?",
        body: "Toto je konečné. Obsazenou nabídku už nelze změnit a okamžitě zmizí z veřejných stránek.",
        button: "Označit jako obsazenou",
      },
    },
    staleOpen: (days: number) =>
      `Otevřená déle než ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
    inProgress: (count: number) =>
      plural("cs", count, {
        one: `${count} žádost se stále vyřizuje`,
        few: `${count} žádosti se stále vyřizují`,
        many: `${count} žádosti se stále vyřizuje`,
        other: `${count} žádostí se stále vyřizuje`,
      }),
    cityBeforePublishing: "Před zveřejněním zadejte město.",
    cityOfVacancy: "Zadejte město nabídky práce.",
  },
  de: {
    publish: { label: "Veröffentlichen", done: "Die Stelle ist veröffentlicht" },
    reopen: { label: "Wieder öffnen", done: "Die Stelle ist wieder offen" },
    pause: { label: "Pausieren", done: "Die Stelle ist pausiert" },
    close: {
      label: "Schließen",
      done: "Die Stelle ist geschlossen",
      confirm: {
        title: "Diese Stelle schließen?",
        body: "Sie verschwindet sofort von den öffentlichen Seiten und nimmt keine neuen Bewerbungen an. Sie können sie später wieder öffnen.",
        button: "Stelle schließen",
      },
    },
    fill: {
      label: "Als besetzt markieren",
      done: "Die Stelle ist als besetzt markiert",
      confirm: {
        title: "Diese Stelle als besetzt markieren?",
        body: "Das ist endgültig. Eine besetzte Stelle kann nicht mehr geändert werden und verschwindet sofort von den öffentlichen Seiten.",
        button: "Als besetzt markieren",
      },
    },
    staleOpen: (days: number) => `Seit mehr als ${days} ${plural("de", days, { one: "Tag", other: "Tagen" })} offen`,
    inProgress: (count: number) =>
      plural("de", count, { one: `${count} Bewerbung ist noch in Bearbeitung`, other: `${count} Bewerbungen sind noch in Bearbeitung` }),
    cityBeforePublishing: "Geben Sie vor dem Veröffentlichen die Stadt ein.",
    cityOfVacancy: "Geben Sie die Stadt der Stelle ein.",
  },
});
