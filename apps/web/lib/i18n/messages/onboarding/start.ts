import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";

const B = BRAND_NAME;

// The first steps of onboarding for every account kind, the owner's two-step set-up and the welcome screen after the last
// step.
export const onboardingStartMessages = defineMessages({
  en: {
    welcomeTitle: "Welcome",
    company: {
      title: "Tell us about your company",
      partnerDescription: "Our team reviews these details before your company is listed. You can edit most of them later.",
      employerDescription: "This is how candidates see you. You can edit most of it later.",
    },
    worker: {
      title: "Create your CHARA Passport",
      description: "One profile for every application. An employer sees it only when you apply to one of their jobs.",
    },
    chooseKind: {
      title: "Choose your account type",
      description: `Tell us how you will use ${B} and accept the documents for it to finish creating your account.`,
    },
    setUp: {
      worker: "Set up your Worker account",
      company: "Set up your Employer account",
      recruitment_company: "Set up your Recruitment company account",
      staffing_company: "Set up your Staffing company account",
    },
    documentChanged: "A document you accepted at sign-up has changed, or was not recorded. Accept the current version to continue.",
    acceptAndContinue: "Accept and continue",
    security: {
      title: "Secure your account",
      description: `As the owner you can see applicants' documents and your company's billing, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
    },
    welcome: {
      title: (name: string) => `Welcome to ${B}, ${name}`,
      companyDescription: "Your company is set up and your account is protected. Choose where to start.",
      workerDescription: "Your passport is ready. Choose where to start.",
      companyTiles: {
        postJob: { title: "Post your first job", text: "Describe the role and publish it." },
        invite: { title: "Invite your team", text: "Hire together with your colleagues." },
        plan: { title: "Review your plan", text: "Compare the plans and choose yours." },
      },
      workerTiles: {
        search: { title: "Search jobs", text: "Find vacancies that match your skills." },
        passport: { title: "Complete your passport", text: "Add your occupation, skills and languages." },
        availability: { title: "Set availability", text: "Tell employers when you can start." },
      },
    },
  },
  lt: {
    welcomeTitle: "Sveiki",
    company: {
      title: "Papasakokite apie savo įmonę",
      partnerDescription: "Prieš įtraukdama jūsų įmonę į sąrašą, mūsų komanda peržiūri šiuos duomenis. Daugumą jų vėliau galėsite redaguoti.",
      employerDescription: "Taip jus mato kandidatai. Daugumą duomenų vėliau galėsite redaguoti.",
    },
    worker: {
      title: "Sukurkite savo CHARA Passport",
      description: "Vienas profilis visoms paraiškoms. Darbdavys jį mato tik tada, kai teikiate paraišką į vieną iš jo darbo skelbimų.",
    },
    chooseKind: {
      title: "Pasirinkite paskyros tipą",
      description: `Nurodykite, kaip naudositės ${B}, ir sutikite su tam skirtais dokumentais, kad užbaigtumėte paskyros kūrimą.`,
    },
    setUp: {
      worker: "Nustatykite darbuotojo paskyrą",
      company: "Nustatykite darbdavio paskyrą",
      recruitment_company: "Nustatykite įdarbinimo agentūros paskyrą",
      staffing_company: "Nustatykite laikinojo įdarbinimo įmonės paskyrą",
    },
    documentChanged: "Dokumentas, su kuriuo sutikote registruodamiesi, pasikeitė arba nebuvo užregistruotas. Kad tęstumėte, sutikite su dabartine versija.",
    acceptAndContinue: "Sutikti ir tęsti",
    security: {
      title: "Apsaugokite savo paskyrą",
      description: `Kaip savininkas matote kandidatų dokumentus ir įmonės atsiskaitymus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
    },
    welcome: {
      title: (name: string) => `Sveiki atvykę į ${B}, ${name}`,
      companyDescription: "Jūsų įmonė nustatyta, o paskyra apsaugota. Pasirinkite, nuo ko pradėti.",
      workerDescription: "Jūsų CHARA Passport paruoštas. Pasirinkite, nuo ko pradėti.",
      companyTiles: {
        postJob: { title: "Paskelbkite pirmąjį darbo skelbimą", text: "Aprašykite pareigas ir paskelbkite skelbimą." },
        invite: { title: "Pakvieskite savo komandą", text: "Samdykite kartu su kolegomis." },
        plan: { title: "Peržiūrėkite savo planą", text: "Palyginkite planus ir pasirinkite savąjį." },
      },
      workerTiles: {
        search: { title: "Ieškoti darbo", text: "Raskite darbo skelbimus, atitinkančius jūsų įgūdžius." },
        passport: { title: "Užpildykite savo CHARA Passport", text: "Pridėkite profesiją, įgūdžius ir kalbas." },
        availability: { title: "Nurodykite, kada galite dirbti", text: "Praneškite darbdaviams, kada galite pradėti." },
      },
    },
  },
  ar: {
    welcomeTitle: "مرحبًا",
    company: {
      title: "أخبرنا عن شركتك",
      partnerDescription: "يراجع فريقنا هذه البيانات قبل إدراج شركتك. يمكنك تعديل معظمها لاحقًا.",
      employerDescription: "هكذا يراك المرشحون. يمكنك تعديل معظمها لاحقًا.",
    },
    worker: {
      title: "أنشئ CHARA Passport الخاص بك",
      description: "ملف واحد لكل طلبات التوظيف. لا يراه صاحب العمل إلا عندما تتقدم إلى إحدى وظائفه.",
    },
    chooseKind: {
      title: "اختر نوع حسابك",
      description: `أخبرنا كيف ستستخدم ${B} ووافق على المستندات الخاصة بذلك لإكمال إنشاء حسابك.`,
    },
    setUp: {
      worker: "أعدّ حسابك كعامل",
      company: "أعدّ حسابك كصاحب عمل",
      recruitment_company: "أعدّ حسابك كشركة استقدام",
      staffing_company: "أعدّ حسابك كشركة توريد عمالة",
    },
    documentChanged: "تغيّر مستند وافقت عليه عند التسجيل، أو لم يُسجَّل. وافق على النسخة الحالية للمتابعة.",
    acceptAndContinue: "موافقة ومتابعة",
    security: {
      title: "أمّن حسابك",
      description: `بصفتك المالك يمكنك الاطلاع على مستندات المتقدمين وفوترة شركتك، لذلك تطلب ${B} رمزًا من تطبيق المصادقة قبل فتحها. يستغرق ذلك دقيقة تقريبًا.`,
    },
    welcome: {
      title: (name: string) => `مرحبًا بك في ${B}، ${name}`,
      companyDescription: "تم إعداد شركتك وحسابك محمي. اختر من أين تبدأ.",
      workerDescription: "أصبح CHARA Passport الخاص بك جاهزًا. اختر من أين تبدأ.",
      companyTiles: {
        postJob: { title: "انشر وظيفتك الأولى", text: "صِف الدور وانشره." },
        invite: { title: "ادعُ فريقك", text: "وظّف بالتعاون مع زملائك." },
        plan: { title: "راجع باقتك", text: "قارن الباقات واختر ما يناسبك." },
      },
      workerTiles: {
        search: { title: "ابحث عن وظائف", text: "اعثر على وظائف تناسب مهاراتك." },
        passport: { title: "أكمل CHARA Passport الخاص بك", text: "أضف مهنتك ومهاراتك ولغاتك." },
        availability: { title: "حدّد موعد توفرك", text: "أخبر أصحاب العمل متى يمكنك البدء." },
      },
    },
  },
  pl: {
    welcomeTitle: "Witaj",
    company: {
      title: "Opowiedz nam o swojej firmie",
      partnerDescription: "Nasz zespół sprawdza te dane, zanim firma pojawi się na liście. Większość z nich możesz później edytować.",
      employerDescription: "Tak widzą cię kandydaci. Większość tych danych możesz później edytować.",
    },
    worker: {
      title: "Utwórz swój CHARA Passport",
      description: "Jeden profil do każdej aplikacji. Pracodawca widzi go tylko wtedy, gdy aplikujesz na jedną z jego ofert pracy.",
    },
    chooseKind: {
      title: "Wybierz typ konta",
      description: `Powiedz nam, jak będziesz korzystać z ${B}, i zaakceptuj odpowiednie dokumenty, aby dokończyć zakładanie konta.`,
    },
    setUp: {
      worker: "Skonfiguruj konto pracownika",
      company: "Skonfiguruj konto pracodawcy",
      recruitment_company: "Skonfiguruj konto agencji rekrutacyjnej",
      staffing_company: "Skonfiguruj konto agencji pracy tymczasowej",
    },
    documentChanged: "Dokument zaakceptowany przy rejestracji zmienił się lub nie został zapisany. Zaakceptuj aktualną wersję, aby kontynuować.",
    acceptAndContinue: "Akceptuj i kontynuuj",
    security: {
      title: "Zabezpiecz swoje konto",
      description: `Jako właściciel widzisz dokumenty kandydatów i rozliczenia firmy, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
    },
    welcome: {
      title: (name: string) => `Witamy w ${B}, ${name}`,
      companyDescription: "Firma jest skonfigurowana, a konto zabezpieczone. Wybierz, od czego zacząć.",
      workerDescription: "Twój CHARA Passport jest gotowy. Wybierz, od czego zacząć.",
      companyTiles: {
        postJob: { title: "Opublikuj pierwszą ofertę pracy", text: "Opisz stanowisko i opublikuj ofertę." },
        invite: { title: "Zaproś swój zespół", text: "Zatrudniaj razem ze współpracownikami." },
        plan: { title: "Sprawdź swój plan", text: "Porównaj plany i wybierz swój." },
      },
      workerTiles: {
        search: { title: "Szukaj pracy", text: "Znajdź oferty pasujące do twoich umiejętności." },
        passport: { title: "Uzupełnij swój CHARA Passport", text: "Dodaj zawód, umiejętności i języki." },
        availability: { title: "Ustaw dostępność", text: "Powiedz pracodawcom, kiedy możesz zacząć." },
      },
    },
  },
  cs: {
    welcomeTitle: "Vítejte",
    company: {
      title: "Řekněte nám o své společnosti",
      partnerDescription: "Náš tým tyto údaje zkontroluje, než vaši společnost zveřejní. Většinu z nich můžete později upravit.",
      employerDescription: "Takto vás vidí uchazeči. Většinu údajů můžete později upravit.",
    },
    worker: {
      title: "Vytvořte si CHARA Passport",
      description: "Jeden profil pro všechny žádosti. Zaměstnavatel ho uvidí, jen když se ucházíte o některou z jeho nabídek práce.",
    },
    chooseKind: {
      title: "Vyberte typ účtu",
      description: `Řekněte nám, jak budete ${B} používat, a přijměte příslušné dokumenty, abyste dokončili vytvoření účtu.`,
    },
    setUp: {
      worker: "Nastavte si účet pracovníka",
      company: "Nastavte si účet zaměstnavatele",
      recruitment_company: "Nastavte si účet náborové společnosti",
      staffing_company: "Nastavte si účet agentury práce",
    },
    documentChanged: "Dokument, který jste přijali při registraci, se změnil nebo nebyl zaznamenán. Chcete-li pokračovat, přijměte aktuální verzi.",
    acceptAndContinue: "Přijmout a pokračovat",
    security: {
      title: "Zabezpečte svůj účet",
      description: `Jako vlastník vidíte dokumenty uchazečů a fakturaci společnosti, proto ${B} před jejich otevřením žádá kód z ověřovací aplikace. Zabere to asi minutu.`,
    },
    welcome: {
      title: (name: string) => `Vítejte v ${B}, ${name}`,
      companyDescription: "Vaše společnost je nastavená a účet chráněný. Vyberte, čím začít.",
      workerDescription: "Váš CHARA Passport je připravený. Vyberte, čím začít.",
      companyTiles: {
        postJob: { title: "Zveřejněte první nabídku práce", text: "Popište pozici a zveřejněte ji." },
        invite: { title: "Pozvěte svůj tým", text: "Najímejte společně s kolegy." },
        plan: { title: "Zkontrolujte svůj tarif", text: "Porovnejte tarify a vyberte si." },
      },
      workerTiles: {
        search: { title: "Hledat práci", text: "Najděte nabídky, které odpovídají vašim dovednostem." },
        passport: { title: "Doplňte svůj CHARA Passport", text: "Přidejte profesi, dovednosti a jazyky." },
        availability: { title: "Nastavte dostupnost", text: "Dejte zaměstnavatelům vědět, kdy můžete nastoupit." },
      },
    },
  },
  de: {
    welcomeTitle: "Willkommen",
    company: {
      title: "Erzählen Sie uns von Ihrem Unternehmen",
      partnerDescription: "Unser Team prüft diese Angaben, bevor Ihr Unternehmen gelistet wird. Die meisten davon können Sie später bearbeiten.",
      employerDescription: "So sehen Bewerber Sie. Das meiste davon können Sie später bearbeiten.",
    },
    worker: {
      title: "Erstellen Sie Ihren CHARA Passport",
      description: "Ein Profil für jede Bewerbung. Ein Arbeitgeber sieht es nur, wenn Sie sich auf eine seiner Stellen bewerben.",
    },
    chooseKind: {
      title: "Wählen Sie Ihre Kontoart",
      description: `Sagen Sie uns, wie Sie ${B} nutzen werden, und akzeptieren Sie die zugehörigen Dokumente, um Ihr Konto fertig anzulegen.`,
    },
    setUp: {
      worker: "Richten Sie Ihr Konto als Arbeitskraft ein",
      company: "Richten Sie Ihr Konto als Arbeitgeber ein",
      recruitment_company: "Richten Sie Ihr Konto als Personalvermittler ein",
      staffing_company: "Richten Sie Ihr Konto als Zeitarbeitsunternehmen ein",
    },
    documentChanged: "Ein Dokument, das Sie bei der Registrierung akzeptiert haben, wurde geändert oder nicht erfasst. Akzeptieren Sie die aktuelle Version, um fortzufahren.",
    acceptAndContinue: "Akzeptieren und fortfahren",
    security: {
      title: "Sichern Sie Ihr Konto",
      description: `Als Inhaber sehen Sie die Dokumente von Bewerbern und die Abrechnung Ihres Unternehmens, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
    },
    welcome: {
      title: (name: string) => `Willkommen bei ${B}, ${name}`,
      companyDescription: "Ihr Unternehmen ist eingerichtet und Ihr Konto geschützt. Wählen Sie, womit Sie beginnen.",
      workerDescription: "Ihr CHARA Passport ist bereit. Wählen Sie, womit Sie beginnen.",
      companyTiles: {
        postJob: { title: "Erste Stelle veröffentlichen", text: "Beschreiben Sie die Stelle und veröffentlichen Sie sie." },
        invite: { title: "Team einladen", text: "Stellen Sie gemeinsam mit Ihren Kollegen ein." },
        plan: { title: "Tarif prüfen", text: "Vergleichen Sie die Tarife und wählen Sie Ihren." },
      },
      workerTiles: {
        search: { title: "Stellen suchen", text: "Finden Sie Stellen, die zu Ihren Fähigkeiten passen." },
        passport: { title: "CHARA Passport vervollständigen", text: "Fügen Sie Beruf, Fähigkeiten und Sprachen hinzu." },
        availability: { title: "Verfügbarkeit angeben", text: "Sagen Sie Arbeitgebern, wann Sie anfangen können." },
      },
    },
  },
});
