import { defineMessages } from "@/lib/i18n/messages";

// The notification settings page, its form for new-application emails, and the refusals of the form and its actions. English
// daily_summary must keep DAILY_SUMMARY_TIME_TEXT of lib/validation/notifications.ts, which the e2e spec reads.
export const notificationSettingsMessages = defineMessages({
  en: {
    title: "Notification settings",
    description: "Every notification is shown in the app. Choose which ones also reach you by email.",
    newApplications: {
      title: "New applications",
      description: "Choose how you hear about applications to your vacancies. This applies to you only.",
      onlyWhileOn: "This choice applies only while the “New applications” emails are switched on under Email notifications.",
    },
    applicationUpdates: {
      title: "Application updates",
      description: "We email you whenever the stage of an application changes, except when an employer opens it.",
      alwaysSent: "Application status emails are always sent. They cannot be switched off.",
    },
    emailNotifications: {
      title: "Email notifications",
      description: "Every notification is shown in the app. Choose which ones are also sent to you by email.",
    },
    alwaysSent: "Always sent",
    alwaysSentDescription: "These emails concern your account or your obligations and cannot be switched off.",
    delivery: {
      legend: "Emails about new applications",
      immediate: { label: "Immediately", description: "One email for each new application, as it arrives." },
      daily_summary: { label: "Daily summary", description: "One email a day at 08:00 Central European time, only when there are new applications." },
    },
    save: "Save",
    notSaved: "The settings were not saved",
    saved: "Notification settings saved",
    errors: {
      chooseDelivery: "Choose how to receive new-application emails.",
      chooseKind: "Choose at least one kind.",
      onlyEmployers: "Only employer accounts can choose how new-application emails are sent.",
      mandatoryKind: "Emails that are always sent cannot be switched off.",
    },
  },
  lt: {
    title: "Pranešimų nustatymai",
    description: "Visi pranešimai rodomi platformoje. Pasirinkite, kuriuos iš jų gausite ir el. paštu.",
    newApplications: {
      title: "Naujos paraiškos",
      description: "Pasirinkite, kaip sužinosite apie paraiškas į jūsų darbo skelbimus. Tai taikoma tik jums.",
      onlyWhileOn: "Šis pasirinkimas galioja tik tada, kai skiltyje „El. pašto pranešimai“ įjungti laiškai „Naujos paraiškos“.",
    },
    applicationUpdates: {
      title: "Paraiškų naujienos",
      description: "Siunčiame jums el. laišką kaskart, kai pasikeičia paraiškos etapas, išskyrus atvejus, kai darbdavys ją atidaro.",
      alwaysSent: "El. laiškai apie paraiškų būseną siunčiami visada. Jų išjungti negalima.",
    },
    emailNotifications: {
      title: "El. pašto pranešimai",
      description: "Visi pranešimai rodomi platformoje. Pasirinkite, kuriuos iš jų jums siųsti ir el. paštu.",
    },
    alwaysSent: "Siunčiama visada",
    alwaysSentDescription: "Šie laiškai susiję su jūsų paskyra arba jūsų įsipareigojimais, todėl jų išjungti negalima.",
    delivery: {
      legend: "El. laiškai apie naujas paraiškas",
      immediate: { label: "Iš karto", description: "Po vieną laišką apie kiekvieną naują paraišką, vos ji gaunama." },
      daily_summary: { label: "Dienos suvestinė", description: "Vienas laiškas per dieną 08:00 Vidurio Europos laiku, tik kai yra naujų paraiškų." },
    },
    save: "Išsaugoti",
    notSaved: "Nustatymai neišsaugoti",
    saved: "Pranešimų nustatymai išsaugoti",
    errors: {
      chooseDelivery: "Pasirinkite, kaip gauti laiškus apie naujas paraiškas.",
      chooseKind: "Pasirinkite bent vieną rūšį.",
      onlyEmployers: "Tik darbdavių paskyros gali pasirinkti, kaip siunčiami laiškai apie naujas paraiškas.",
      mandatoryKind: "Visada siunčiamų laiškų išjungti negalima.",
    },
  },
  ar: {
    title: "إعدادات الإشعارات",
    description: "تظهر كل الإشعارات على المنصة. اختر ما يصلك منها أيضًا بالبريد الإلكتروني.",
    newApplications: {
      title: "طلبات التوظيف الجديدة",
      description: "اختر كيف تعرف بطلبات التوظيف على وظائفك. ينطبق هذا عليك وحدك.",
      onlyWhileOn: "ينطبق هذا الاختيار فقط ما دامت رسائل «طلبات التوظيف الجديدة» مفعّلة ضمن إشعارات البريد الإلكتروني.",
    },
    applicationUpdates: {
      title: "تحديثات طلبات التوظيف",
      description: "نرسل إليك بريدًا إلكترونيًا كلما تغيّرت مرحلة طلب توظيف، إلا عندما يفتحه صاحب العمل.",
      alwaysSent: "تُرسل رسائل حالة طلبات التوظيف دائمًا. لا يمكن إيقافها.",
    },
    emailNotifications: {
      title: "إشعارات البريد الإلكتروني",
      description: "تظهر كل الإشعارات على المنصة. اختر ما يُرسل إليك منها أيضًا بالبريد الإلكتروني.",
    },
    alwaysSent: "تُرسل دائمًا",
    alwaysSentDescription: "تتعلق هذه الرسائل بحسابك أو بالتزاماتك ولا يمكن إيقافها.",
    delivery: {
      legend: "رسائل البريد الإلكتروني عن طلبات التوظيف الجديدة",
      immediate: { label: "فورًا", description: "رسالة واحدة لكل طلب توظيف جديد فور وصوله." },
      daily_summary: { label: "ملخص يومي", description: "رسالة واحدة يوميًا في الساعة 08:00 بتوقيت وسط أوروبا، فقط عند وجود طلبات توظيف جديدة." },
    },
    save: "حفظ",
    notSaved: "لم تُحفظ الإعدادات",
    saved: "تم حفظ إعدادات الإشعارات",
    errors: {
      chooseDelivery: "اختر طريقة تلقي رسائل طلبات التوظيف الجديدة.",
      chooseKind: "اختر نوعًا واحدًا على الأقل.",
      onlyEmployers: "يمكن لحسابات أصحاب العمل فقط اختيار طريقة إرسال رسائل طلبات التوظيف الجديدة.",
      mandatoryKind: "لا يمكن إيقاف الرسائل التي تُرسل دائمًا.",
    },
  },
  pl: {
    title: "Ustawienia powiadomień",
    description: "Wszystkie powiadomienia są widoczne na platformie. Wybierz, które mają też trafiać do ciebie e-mailem.",
    newApplications: {
      title: "Nowe aplikacje",
      description: "Wybierz, jak chcesz dowiadywać się o aplikacjach na twoje oferty pracy. Dotyczy to tylko ciebie.",
      onlyWhileOn: "Ten wybór obowiązuje tylko wtedy, gdy e-maile „Nowe aplikacje” są włączone w sekcji Powiadomienia e-mail.",
    },
    applicationUpdates: {
      title: "Aktualizacje aplikacji",
      description: "Wysyłamy ci e-mail za każdym razem, gdy zmienia się etap aplikacji, z wyjątkiem jej otwarcia przez pracodawcę.",
      alwaysSent: "E-maile o statusie aplikacji są wysyłane zawsze. Nie można ich wyłączyć.",
    },
    emailNotifications: {
      title: "Powiadomienia e-mail",
      description: "Wszystkie powiadomienia są widoczne na platformie. Wybierz, które mają być też wysyłane do ciebie e-mailem.",
    },
    alwaysSent: "Wysyłane zawsze",
    alwaysSentDescription: "Te e-maile dotyczą twojego konta lub twoich obowiązków i nie można ich wyłączyć.",
    delivery: {
      legend: "E-maile o nowych aplikacjach",
      immediate: { label: "Natychmiast", description: "Jeden e-mail o każdej nowej aplikacji, zaraz po jej wpłynięciu." },
      daily_summary: { label: "Podsumowanie dzienne", description: "Jeden e-mail dziennie o 08:00 czasu środkowoeuropejskiego, tylko gdy są nowe aplikacje." },
    },
    save: "Zapisz",
    notSaved: "Ustawienia nie zostały zapisane",
    saved: "Zapisano ustawienia powiadomień",
    errors: {
      chooseDelivery: "Wybierz, jak otrzymywać e-maile o nowych aplikacjach.",
      chooseKind: "Wybierz co najmniej jeden rodzaj.",
      onlyEmployers: "Tylko konta pracodawców mogą wybrać sposób wysyłania e-maili o nowych aplikacjach.",
      mandatoryKind: "E-maili wysyłanych zawsze nie można wyłączyć.",
    },
  },
  cs: {
    title: "Nastavení oznámení",
    description: "Všechna oznámení se zobrazují na platformě. Vyberte, která vám mají chodit také e-mailem.",
    newApplications: {
      title: "Nové žádosti",
      description: "Vyberte, jak se dozvíte o žádostech na vaše nabídky práce. Platí to pouze pro vás.",
      onlyWhileOn: "Tato volba platí pouze tehdy, když jsou e-maily „Nové žádosti“ zapnuté v sekci E-mailová oznámení.",
    },
    applicationUpdates: {
      title: "Aktualizace žádostí",
      description: "Pošleme vám e-mail pokaždé, když se změní fáze žádosti, kromě případu, kdy ji zaměstnavatel otevře.",
      alwaysSent: "E-maily o stavu žádostí se odesílají vždy. Nelze je vypnout.",
    },
    emailNotifications: {
      title: "E-mailová oznámení",
      description: "Všechna oznámení se zobrazují na platformě. Vyberte, která vám mají být zasílána také e-mailem.",
    },
    alwaysSent: "Odesílá se vždy",
    alwaysSentDescription: "Tyto e-maily se týkají vašeho účtu nebo vašich povinností a nelze je vypnout.",
    delivery: {
      legend: "E-maily o nových žádostech",
      immediate: { label: "Okamžitě", description: "Jeden e-mail za každou novou žádost, jakmile dorazí." },
      daily_summary: { label: "Denní souhrn", description: "Jeden e-mail denně v 08:00 středoevropského času, pouze pokud jsou nové žádosti." },
    },
    save: "Uložit",
    notSaved: "Nastavení se neuložilo",
    saved: "Nastavení oznámení uloženo",
    errors: {
      chooseDelivery: "Vyberte, jak chcete dostávat e-maily o nových žádostech.",
      chooseKind: "Vyberte alespoň jeden druh.",
      onlyEmployers: "Způsob zasílání e-mailů o nových žádostech mohou volit pouze účty zaměstnavatelů.",
      mandatoryKind: "E-maily, které se odesílají vždy, nelze vypnout.",
    },
  },
  de: {
    title: "Benachrichtigungseinstellungen",
    description: "Jede Benachrichtigung wird in der App angezeigt. Wählen Sie, welche Sie zusätzlich per E-Mail erhalten.",
    newApplications: {
      title: "Neue Bewerbungen",
      description: "Wählen Sie, wie Sie von Bewerbungen auf Ihre Stellen erfahren. Dies gilt nur für Sie.",
      onlyWhileOn: "Diese Auswahl gilt nur, solange die E-Mails „Neue Bewerbungen“ unter E-Mail-Benachrichtigungen eingeschaltet sind.",
    },
    applicationUpdates: {
      title: "Neuigkeiten zu Bewerbungen",
      description: "Wir senden Ihnen eine E-Mail, sobald sich die Phase einer Bewerbung ändert, außer wenn ein Arbeitgeber sie öffnet.",
      alwaysSent: "E-Mails zum Bewerbungsstatus werden immer gesendet. Sie können nicht abgeschaltet werden.",
    },
    emailNotifications: {
      title: "E-Mail-Benachrichtigungen",
      description: "Jede Benachrichtigung wird in der App angezeigt. Wählen Sie, welche Ihnen zusätzlich per E-Mail gesendet werden.",
    },
    alwaysSent: "Immer gesendet",
    alwaysSentDescription: "Diese E-Mails betreffen Ihr Konto oder Ihre Pflichten und können nicht abgeschaltet werden.",
    delivery: {
      legend: "E-Mails zu neuen Bewerbungen",
      immediate: { label: "Sofort", description: "Eine E-Mail für jede neue Bewerbung, sobald sie eingeht." },
      daily_summary: { label: "Tägliche Zusammenfassung", description: "Eine E-Mail pro Tag um 08:00 Uhr mitteleuropäischer Zeit, nur wenn es neue Bewerbungen gibt." },
    },
    save: "Speichern",
    notSaved: "Die Einstellungen wurden nicht gespeichert",
    saved: "Benachrichtigungseinstellungen gespeichert",
    errors: {
      chooseDelivery: "Wählen Sie, wie Sie E-Mails zu neuen Bewerbungen erhalten möchten.",
      chooseKind: "Wählen Sie mindestens eine Art aus.",
      onlyEmployers: "Nur Arbeitgeberkonten können wählen, wie E-Mails zu neuen Bewerbungen gesendet werden.",
      mandatoryKind: "E-Mails, die immer gesendet werden, können nicht abgeschaltet werden.",
    },
  },
});
