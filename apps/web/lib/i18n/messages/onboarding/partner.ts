import { BRAND_NAME } from "@/lib/brand";
import { defineMessages, plural } from "@/lib/i18n/messages";

const B = BRAND_NAME;

// How long a review usually takes, in working days, after "takes" in each language.
const enDays = (days: number) => plural("en", days, { one: "one working day", other: `${days} working days` });
const ltDays = (days: number) =>
  plural("lt", days, { one: `${days} darbo dieną`, few: `${days} darbo dienas`, many: `${days} darbo dienos`, other: `${days} darbo dienų` });
const arDays = (days: number) =>
  plural("ar", days, { one: "يوم عمل واحد", two: "يومَي عمل", few: `${days} أيام عمل`, many: `${days} يوم عمل`, other: `${days} يوم عمل` });
const plDays = (days: number) =>
  plural("pl", days, { one: "jeden dzień roboczy", few: `${days} dni robocze`, many: `${days} dni roboczych`, other: `${days} dnia roboczego` });
const csDays = (days: number) =>
  plural("cs", days, { one: "jeden pracovní den", few: `${days} pracovní dny`, many: `${days} pracovního dne`, other: `${days} pracovních dnů` });
const deDays = (days: number) => plural("de", days, { one: "einen Arbeitstag", other: `${days} Arbeitstage` });

// The steps after Company for a recruitment or staffing company (FR-J1): Where you serve, What you offer, Commitments,
// Security and Ready, the pending review, and the requests for information of staff (FR-J4).
export const partnerOnboardingMessages = defineMessages({
  en: {
    nextWhereYouServe: "Next: Where you serve",
    nextWhatYouOffer: "Next: What you offer",
    notOpen: (name: string) =>
      `This step is not open yet. ${name} is saved, and your company is not listed until you finish onboarding and our team has reviewed it. Come back to this page to continue.`,
    ownerChoosesOffer: (name: string) => `The owner or an admin of ${name} chooses what you offer. Come back to this page when they have.`,
    ownerChoosesCountries: (name: string) =>
      `The owner or an admin of ${name} chooses the countries where you serve. Come back to this page when they have.`,
    companyDetails: {
      title: "Your company details",
      description: "Our team checks these details in the review.",
      identifierHeading: "Company identifier",
      identifierKinds: { registration_number: "Company registration number", vat_number: "VAT number", other: "Other legal-entity identifier" },
      identifier: "Identifier",
      noIdentifier: "No company registration number or VAT number is recorded yet.",
      locked: "It cannot be changed once a payment has been started for the company.",
      ownerCorrects: "You correct it here.",
      otherCorrects: "The owner corrects it on this page.",
      backToReady: "Back to Ready",
    },
    whereYouServe: {
      title: "Where you serve",
      description: "Employers and job orders reach you through these countries, not through your address. Choose them from the list.",
    },
    whatYouOffer: {
      title: "What you offer",
      description: "Employers, job orders and the directories find you by the occupations you recruit or supply. Choose them from the list.",
    },
    commitments: {
      title: "Commitments",
      accepted: (name: string) => `${name} has accepted the employer-pays commitment. Workers never pay fees to get a job through ${B}.`,
      outdated: (name: string) =>
        `The employer-pays commitment has changed since ${name} accepted it. Workers never pay fees to get a job through ${B}, so every recruitment and staffing company accepts the current version.`,
      open: `Workers never pay fees to get a job through ${B}. Every recruitment and staffing company commits to this before it is listed.`,
      draft: "Draft - not yet approved by legal counsel. The commitment below is a draft; you accept the version shown.",
      continue: "Continue",
      onlyOwner: (name: string) =>
        `Only the owner of ${name} can accept the commitment. Ask them to sign in and accept it, then come back to this page.`,
    },
    security: {
      owner: (name: string) =>
        `As the owner of ${name} you will manage its team, billing, job orders and candidates, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
      admin: (name: string) =>
        `As an admin of ${name} you will manage its team, billing, job orders and candidates, so ${B} asks for a code from an authenticator app before you open them. It takes about a minute.`,
    },
    codeForWorkforce: "Enter your two-step code to add your available workforce",
    codeForLicences: "Enter your two-step code to add your licences",
    reopen: {
      company: "Change your company details",
      where_you_serve: "Change where you serve",
      commitments: "Review the commitment",
      licences: "Update your licences",
    },
    ready: {
      title: "Submit your company for review",
      againTitle: "Submit your company again",
      description: (name: string, days: number) =>
        `Our team reviews ${name} before it is listed in the partner directories. A review usually takes ${enDays(days)}.`,
      infoRequested: {
        company: "Our team asked for more information about your company details. Check and update that step, then submit your company again.",
        where_you_serve:
          "Our team asked for more information about where you serve and what you offer. Check and update that step, then submit your company again.",
        commitments:
          "Our team asked for more information about the employer-pays commitment. Check and update that step, then submit your company again.",
        licences: "Our team asked for more information about your licences. Check and update that step, then submit your company again.",
        none: "Our team asked for more information about your company. Check and update your details, then submit your company again.",
      },
      messageFromTeam: "Message from our team",
      availabilityHeading: "Your available workforce",
      availabilityText:
        "The workers you can supply now, per occupation and source country, for example 40 welders from the Philippines. Employers find you by them. You can change them any time on your workforce profile.",
      availabilityTextStaffing:
        "The workers you can supply now, per occupation and source country, for example 40 welders from the Philippines. Employers find you by them. You can change them any time on your workforce profile. List at least one group before you submit.",
      agencyLicenceHeading: "Your agency licence",
      recruitmentLicenceHeading: "Your recruitment licence",
      agencyLicenceText:
        "A staffing company needs at least one current agency licence before it submits: the permit that lets you lease workers to employers, such as a German temporary agency work permit. Only our team sees it.",
      recruitmentLicenceText:
        "A recruitment company needs at least one current licence before it submits: the licence to recruit and place workers, such as an Overseas Employment Promoter licence in Pakistan or a DMW licence in the Philippines. Only our team sees it.",
      seeLicences: "See the licences on the workforce profile",
      memberSubmits: (name: string) => `The owner or an admin of ${name} submits the company for review.`,
    },
    pending: {
      title: "Your company is waiting for review",
      description: (name: string, days: number) =>
        `Our team is reviewing ${name}. A review usually takes ${enDays(days)}. Until it is done, your company is not shown to employers.`,
      descriptionListed: (name: string, days: number) =>
        `Our team is reviewing ${name}. A review usually takes ${enDays(days)}. Your company stays listed while our team reviews the change.`,
      nextHeading: "What you can do now",
      tiles: {
        profile: { title: "Complete your workforce profile", text: "Check the countries and occupations employers will find you by." },
        plan: { title: "Choose a plan", text: "Compare the plans for your company." },
        invite: { title: "Invite your team", text: "Keep your profile and listings up to date together." },
        dashboard: { title: "Go to your dashboard", text: "See where your review stands." },
      },
    },
  },
  lt: {
    nextWhereYouServe: "Toliau: kur teikiate paslaugas",
    nextWhatYouOffer: "Toliau: ką siūlote",
    notOpen: (name: string) =>
      `Šis žingsnis dar neatidarytas. Įmonė ${name} išsaugota, tačiau ji nebus įtraukta į sąrašą, kol nebaigsite pradinio nustatymo ir mūsų komanda jos neperžiūrės. Grįžkite į šį puslapį, kad tęstumėte.`,
    ownerChoosesOffer: (name: string) =>
      `Įmonės ${name} savininkas arba administratorius pasirenka, ką siūlote. Grįžkite į šį puslapį, kai jie tai padarys.`,
    ownerChoosesCountries: (name: string) =>
      `Įmonės ${name} savininkas arba administratorius pasirenka šalis, kuriose teikiate paslaugas. Grįžkite į šį puslapį, kai jie tai padarys.`,
    companyDetails: {
      title: "Jūsų įmonės duomenys",
      description: "Mūsų komanda šiuos duomenis patikrina peržiūros metu.",
      identifierHeading: "Įmonės identifikatorius",
      identifierKinds: { registration_number: "Įmonės registracijos numeris", vat_number: "PVM mokėtojo kodas", other: "Kitas juridinio asmens identifikatorius" },
      identifier: "Identifikatorius",
      noIdentifier: "Įmonės registracijos numeris ar PVM mokėtojo kodas dar neįrašytas.",
      locked: "Jo pakeisti negalima, kai įmonei jau pradėtas mokėjimas.",
      ownerCorrects: "Jį galite pataisyti čia.",
      otherCorrects: "Savininkas jį taiso šiame puslapyje.",
      backToReady: "Atgal į žingsnį „Paruošta“",
    },
    whereYouServe: {
      title: "Kur teikiate paslaugas",
      description: "Darbdaviai ir darbo užsakymai jus pasiekia per šias šalis, o ne per jūsų adresą. Pasirinkite jas iš sąrašo.",
    },
    whatYouOffer: {
      title: "Ką siūlote",
      description: "Darbdaviai, darbo užsakymai ir katalogai jus randa pagal profesijas, kurioms verbuojate ar tiekiate darbuotojus. Pasirinkite jas iš sąrašo.",
    },
    commitments: {
      title: "Įsipareigojimai",
      accepted: (name: string) =>
        `Įmonė ${name} sutiko su įsipareigojimu „moka darbdavys“. Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}.`,
      outdated: (name: string) =>
        `Įsipareigojimas „moka darbdavys“ pasikeitė nuo tada, kai įmonė ${name} su juo sutiko. Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}, todėl kiekviena įdarbinimo agentūra ir laikinojo įdarbinimo įmonė sutinka su dabartine versija.`,
      open: `Darbuotojai niekada nemoka mokesčių, kad gautų darbą per ${B}. Kiekviena įdarbinimo agentūra ir laikinojo įdarbinimo įmonė prisiima šį įsipareigojimą prieš įtraukiant ją į sąrašą.`,
      draft: "Projektas – teisininkai jo dar nepatvirtino. Toliau pateiktas įsipareigojimas yra projektas; sutinkate su rodoma versija.",
      continue: "Tęsti",
      onlyOwner: (name: string) =>
        `Su įsipareigojimu gali sutikti tik įmonės ${name} savininkas. Paprašykite jo prisijungti ir sutikti, tada grįžkite į šį puslapį.`,
    },
    security: {
      owner: (name: string) =>
        `Kaip įmonės ${name} savininkas tvarkysite jos komandą, atsiskaitymus, darbo užsakymus ir kandidatus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
      admin: (name: string) =>
        `Kaip įmonės ${name} administratorius tvarkysite jos komandą, atsiskaitymus, darbo užsakymus ir kandidatus, todėl prieš juos atidarant ${B} paprašo kodo iš autentifikavimo programėlės. Tai užtrunka apie minutę.`,
    },
    codeForWorkforce: "Įveskite dviejų veiksmų patvirtinimo kodą, kad pridėtumėte turimą darbo jėgą",
    codeForLicences: "Įveskite dviejų veiksmų patvirtinimo kodą, kad pridėtumėte licencijas",
    reopen: {
      company: "Pakeisti įmonės duomenis",
      where_you_serve: "Pakeisti, kur teikiate paslaugas",
      commitments: "Peržiūrėti įsipareigojimą",
      licences: "Atnaujinti licencijas",
    },
    ready: {
      title: "Pateikite įmonę peržiūrai",
      againTitle: "Pateikite įmonę dar kartą",
      description: (name: string, days: number) =>
        `Prieš įtraukdama įmonę ${name} į partnerių katalogus, mūsų komanda ją peržiūri. Peržiūra paprastai trunka ${ltDays(days)}.`,
      infoRequested: {
        company: "Mūsų komanda paprašė daugiau informacijos apie jūsų įmonės duomenis. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
        where_you_serve:
          "Mūsų komanda paprašė daugiau informacijos apie tai, kur teikiate paslaugas ir ką siūlote. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
        commitments:
          "Mūsų komanda paprašė daugiau informacijos apie įsipareigojimą „moka darbdavys“. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
        licences: "Mūsų komanda paprašė daugiau informacijos apie jūsų licencijas. Patikrinkite ir atnaujinkite tą žingsnį, tada pateikite įmonę dar kartą.",
        none: "Mūsų komanda paprašė daugiau informacijos apie jūsų įmonę. Patikrinkite ir atnaujinkite savo duomenis, tada pateikite įmonę dar kartą.",
      },
      messageFromTeam: "Mūsų komandos žinutė",
      availabilityHeading: "Jūsų turima darbo jėga",
      availabilityText:
        "Darbuotojai, kuriuos galite pasiūlyti dabar, pagal profesiją ir kilmės šalį, pavyzdžiui, 40 suvirintojų iš Filipinų. Darbdaviai jus randa pagal juos. Juos bet kada galite pakeisti savo darbo jėgos profilyje.",
      availabilityTextStaffing:
        "Darbuotojai, kuriuos galite pasiūlyti dabar, pagal profesiją ir kilmės šalį, pavyzdžiui, 40 suvirintojų iš Filipinų. Darbdaviai jus randa pagal juos. Juos bet kada galite pakeisti savo darbo jėgos profilyje. Prieš pateikdami nurodykite bent vieną grupę.",
      agencyLicenceHeading: "Jūsų agentūros licencija",
      recruitmentLicenceHeading: "Jūsų įdarbinimo licencija",
      agencyLicenceText:
        "Laikinojo įdarbinimo įmonė prieš pateikdama turi turėti bent vieną galiojančią agentūros licenciją: leidimą perleisti darbuotojus darbdaviams, pavyzdžiui, Vokietijos laikinojo įdarbinimo leidimą. Ją mato tik mūsų komanda.",
      recruitmentLicenceText:
        "Įdarbinimo agentūra prieš pateikdama turi turėti bent vieną galiojančią licenciją: licenciją verbuoti ir įdarbinti darbuotojus, pavyzdžiui, Pakistano „Overseas Employment Promoter“ licenciją arba Filipinų DMW licenciją. Ją mato tik mūsų komanda.",
      seeLicences: "Žiūrėti licencijas darbo jėgos profilyje",
      memberSubmits: (name: string) => `Įmonę ${name} peržiūrai pateikia jos savininkas arba administratorius.`,
    },
    pending: {
      title: "Jūsų įmonė laukia peržiūros",
      description: (name: string, days: number) =>
        `Mūsų komanda peržiūri įmonę ${name}. Peržiūra paprastai trunka ${ltDays(days)}. Kol ji nebaigta, jūsų įmonė darbdaviams nerodoma.`,
      descriptionListed: (name: string, days: number) =>
        `Mūsų komanda peržiūri įmonę ${name}. Peržiūra paprastai trunka ${ltDays(days)}. Kol mūsų komanda peržiūri pakeitimą, jūsų įmonė lieka sąraše.`,
      nextHeading: "Ką galite daryti dabar",
      tiles: {
        profile: { title: "Užpildykite darbo jėgos profilį", text: "Patikrinkite šalis ir profesijas, pagal kurias jus ras darbdaviai." },
        plan: { title: "Pasirinkite planą", text: "Palyginkite planus savo įmonei." },
        invite: { title: "Pakvieskite savo komandą", text: "Kartu atnaujinkite profilį ir skelbimus." },
        dashboard: { title: "Eiti į suvestinę", text: "Sužinokite, kaip vyksta peržiūra." },
      },
    },
  },
  ar: {
    nextWhereYouServe: "التالي: أين تقدّم خدماتك",
    nextWhatYouOffer: "التالي: ما تقدّمه",
    notOpen: (name: string) =>
      `هذه الخطوة غير متاحة بعد. تم حفظ ${name}، ولن تُدرج شركتك حتى تُكمل الإعداد ويراجعها فريقنا. عُد إلى هذه الصفحة للمتابعة.`,
    ownerChoosesOffer: (name: string) => `يختار مالك ${name} أو أحد مسؤوليها ما تقدّمه. عُد إلى هذه الصفحة بعد أن يفعلوا ذلك.`,
    ownerChoosesCountries: (name: string) =>
      `يختار مالك ${name} أو أحد مسؤوليها البلدان التي تقدّم فيها خدماتك. عُد إلى هذه الصفحة بعد أن يفعلوا ذلك.`,
    companyDetails: {
      title: "بيانات شركتك",
      description: "يتحقق فريقنا من هذه البيانات أثناء المراجعة.",
      identifierHeading: "معرّف الشركة",
      identifierKinds: { registration_number: "رقم السجل التجاري", vat_number: "رقم ضريبة القيمة المضافة", other: "معرّف آخر للكيان القانوني" },
      identifier: "المعرّف",
      noIdentifier: "لم يُسجَّل بعد رقم سجل تجاري أو رقم ضريبة قيمة مضافة.",
      locked: "لا يمكن تغييره بعد بدء أي دفعة للشركة.",
      ownerCorrects: "يمكنك تصحيحه هنا.",
      otherCorrects: "يصحّحه المالك في هذه الصفحة.",
      backToReady: "العودة إلى خطوة «جاهز»",
    },
    whereYouServe: {
      title: "أين تقدّم خدماتك",
      description: "يصل إليك أصحاب العمل وطلبات العمالة عبر هذه البلدان، لا عبر عنوانك. اخترها من القائمة.",
    },
    whatYouOffer: {
      title: "ما تقدّمه",
      description: "يجدك أصحاب العمل وطلبات العمالة والأدلة من خلال المهن التي تستقدم لها أو توفّر عمالتها. اخترها من القائمة.",
    },
    commitments: {
      title: "الالتزامات",
      accepted: (name: string) => `وافقت شركة ${name} على التزام تحمّل صاحب العمل للرسوم. لا يدفع العمال أي رسوم للحصول على وظيفة عبر ${B}.`,
      outdated: (name: string) =>
        `تغيّر التزام تحمّل صاحب العمل للرسوم منذ أن وافقت عليه شركة ${name}. لا يدفع العمال أي رسوم للحصول على وظيفة عبر ${B}، لذا توافق كل شركة استقدام وكل شركة توريد عمالة على النسخة الحالية.`,
      open: `لا يدفع العمال أي رسوم للحصول على وظيفة عبر ${B}. تلتزم كل شركة استقدام وكل شركة توريد عمالة بذلك قبل إدراجها.`,
      draft: "مسودة - لم يعتمدها المستشار القانوني بعد. الالتزام أدناه مسودة، وأنت توافق على النسخة المعروضة.",
      continue: "متابعة",
      onlyOwner: (name: string) => `مالك ${name} وحده يمكنه قبول الالتزام. اطلب منه تسجيل الدخول وقبوله، ثم عُد إلى هذه الصفحة.`,
    },
    security: {
      owner: (name: string) =>
        `بصفتك مالك ${name} ستدير فريقها وفوترتها وطلبات العمالة والمرشحين لديها، لذلك تطلب ${B} رمزًا من تطبيق المصادقة قبل فتحها. يستغرق ذلك دقيقة تقريبًا.`,
      admin: (name: string) =>
        `بصفتك مسؤولًا في ${name} ستدير فريقها وفوترتها وطلبات العمالة والمرشحين لديها، لذلك تطلب ${B} رمزًا من تطبيق المصادقة قبل فتحها. يستغرق ذلك دقيقة تقريبًا.`,
    },
    codeForWorkforce: "أدخل رمز التحقق بخطوتين لإضافة القوى العاملة المتاحة لديك",
    codeForLicences: "أدخل رمز التحقق بخطوتين لإضافة تراخيصك",
    reopen: {
      company: "غيّر بيانات شركتك",
      where_you_serve: "غيّر أين تقدّم خدماتك",
      commitments: "راجع الالتزام",
      licences: "حدّث تراخيصك",
    },
    ready: {
      title: "أرسل شركتك للمراجعة",
      againTitle: "أرسل شركتك مرة أخرى",
      description: (name: string, days: number) => `يراجع فريقنا ${name} قبل إدراجها في أدلة الشركاء. تستغرق المراجعة عادةً ${arDays(days)}.`,
      infoRequested: {
        company: "طلب فريقنا مزيدًا من المعلومات حول بيانات شركتك. راجع تلك الخطوة وحدّثها، ثم أرسل شركتك مرة أخرى.",
        where_you_serve: "طلب فريقنا مزيدًا من المعلومات حول أين تقدّم خدماتك وما تقدّمه. راجع تلك الخطوة وحدّثها، ثم أرسل شركتك مرة أخرى.",
        commitments: "طلب فريقنا مزيدًا من المعلومات حول التزام تحمّل صاحب العمل للرسوم. راجع تلك الخطوة وحدّثها، ثم أرسل شركتك مرة أخرى.",
        licences: "طلب فريقنا مزيدًا من المعلومات حول تراخيصك. راجع تلك الخطوة وحدّثها، ثم أرسل شركتك مرة أخرى.",
        none: "طلب فريقنا مزيدًا من المعلومات حول شركتك. راجع بياناتك وحدّثها، ثم أرسل شركتك مرة أخرى.",
      },
      messageFromTeam: "رسالة من فريقنا",
      availabilityHeading: "القوى العاملة المتاحة لديك",
      availabilityText:
        "العمال الذين يمكنك توفيرهم الآن، حسب المهنة وبلد المصدر، مثل 40 لحّامًا من الفلبين. يجدك أصحاب العمل من خلالهم. يمكنك تغييرهم في أي وقت من ملف القوى العاملة.",
      availabilityTextStaffing:
        "العمال الذين يمكنك توفيرهم الآن، حسب المهنة وبلد المصدر، مثل 40 لحّامًا من الفلبين. يجدك أصحاب العمل من خلالهم. يمكنك تغييرهم في أي وقت من ملف القوى العاملة. أضف مجموعة واحدة على الأقل قبل الإرسال.",
      agencyLicenceHeading: "ترخيص وكالتك",
      recruitmentLicenceHeading: "ترخيص الاستقدام الخاص بك",
      agencyLicenceText:
        "تحتاج شركة توريد العمالة إلى ترخيص وكالة ساري المفعول واحد على الأقل قبل الإرسال: التصريح الذي يتيح لك إعارة العمال لأصحاب العمل، مثل تصريح العمل المؤقت عبر الوكالات في ألمانيا. لا يراه إلا فريقنا.",
      recruitmentLicenceText:
        "تحتاج شركة الاستقدام إلى ترخيص ساري المفعول واحد على الأقل قبل الإرسال: ترخيص استقدام العمال وتوظيفهم، مثل ترخيص Overseas Employment Promoter في باكستان أو ترخيص DMW في الفلبين. لا يراه إلا فريقنا.",
      seeLicences: "اطّلع على التراخيص في ملف القوى العاملة",
      memberSubmits: (name: string) => `يرسل مالك ${name} أو أحد مسؤوليها الشركة للمراجعة.`,
    },
    pending: {
      title: "شركتك بانتظار المراجعة",
      description: (name: string, days: number) =>
        `يراجع فريقنا ${name}. تستغرق المراجعة عادةً ${arDays(days)}. لن تظهر شركتك لأصحاب العمل حتى تنتهي المراجعة.`,
      descriptionListed: (name: string, days: number) =>
        `يراجع فريقنا ${name}. تستغرق المراجعة عادةً ${arDays(days)}. تبقى شركتك مدرجة بينما يراجع فريقنا التغيير.`,
      nextHeading: "ما يمكنك فعله الآن",
      tiles: {
        profile: { title: "أكمل ملف القوى العاملة", text: "تحقق من البلدان والمهن التي سيجدك أصحاب العمل من خلالها." },
        plan: { title: "اختر باقة", text: "قارن الباقات المتاحة لشركتك." },
        invite: { title: "ادعُ فريقك", text: "حافظوا معًا على تحديث ملفكم وقوائمكم." },
        dashboard: { title: "انتقل إلى لوحة التحكم", text: "اطّلع على حالة المراجعة." },
      },
    },
  },
  pl: {
    nextWhereYouServe: "Dalej: gdzie działasz",
    nextWhatYouOffer: "Dalej: co oferujesz",
    notOpen: (name: string) =>
      `Ten krok nie jest jeszcze dostępny. Firma ${name} została zapisana, ale nie pojawi się na liście, dopóki nie dokończysz konfiguracji, a nasz zespół jej nie sprawdzi. Wróć na tę stronę, aby kontynuować.`,
    ownerChoosesOffer: (name: string) => `Właściciel lub administrator firmy ${name} wybiera, co oferujesz. Wróć na tę stronę, gdy to zrobi.`,
    ownerChoosesCountries: (name: string) =>
      `Właściciel lub administrator firmy ${name} wybiera kraje, w których działasz. Wróć na tę stronę, gdy to zrobi.`,
    companyDetails: {
      title: "Dane firmy",
      description: "Te dane nasz zespół sprawdza w trakcie oceny firmy.",
      identifierHeading: "Identyfikator firmy",
      identifierKinds: { registration_number: "Numer rejestrowy firmy", vat_number: "Numer VAT", other: "Inny identyfikator podmiotu prawnego" },
      identifier: "Identyfikator",
      noIdentifier: "Nie zapisano jeszcze numeru rejestrowego firmy ani numeru VAT.",
      locked: "Nie można go zmienić, gdy dla firmy rozpoczęto już płatność.",
      ownerCorrects: "Możesz go poprawić tutaj.",
      otherCorrects: "Właściciel poprawia go na tej stronie.",
      backToReady: "Wróć do kroku „Gotowe”",
    },
    whereYouServe: {
      title: "Gdzie działasz",
      description: "Pracodawcy i zlecenia rekrutacyjne docierają do ciebie przez te kraje, a nie przez twój adres. Wybierz je z listy.",
    },
    whatYouOffer: {
      title: "Co oferujesz",
      description: "Pracodawcy, zlecenia rekrutacyjne i katalogi znajdują cię po zawodach, w których rekrutujesz lub dostarczasz pracowników. Wybierz je z listy.",
    },
    commitments: {
      title: "Zobowiązania",
      accepted: (name: string) =>
        `Firma ${name} zaakceptowała zobowiązanie „płaci pracodawca”. Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}.`,
      outdated: (name: string) =>
        `Zobowiązanie „płaci pracodawca” zmieniło się od czasu, gdy firma ${name} je zaakceptowała. Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}, dlatego każda agencja rekrutacyjna i agencja pracy tymczasowej akceptuje aktualną wersję.`,
      open: `Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}. Każda agencja rekrutacyjna i agencja pracy tymczasowej zobowiązuje się do tego, zanim pojawi się na liście.`,
      draft: "Wersja robocza - jeszcze niezatwierdzona przez prawnika. Poniższe zobowiązanie jest wersją roboczą; akceptujesz wyświetloną wersję.",
      continue: "Dalej",
      onlyOwner: (name: string) =>
        `Tylko właściciel firmy ${name} może zaakceptować zobowiązanie. Poproś go, aby się zalogował i je zaakceptował, a potem wróć na tę stronę.`,
    },
    security: {
      owner: (name: string) =>
        `Jako właściciel firmy ${name} będziesz zarządzać jej zespołem, rozliczeniami, zleceniami rekrutacyjnymi i kandydatami, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
      admin: (name: string) =>
        `Jako administrator firmy ${name} będziesz zarządzać jej zespołem, rozliczeniami, zleceniami rekrutacyjnymi i kandydatami, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
    },
    codeForWorkforce: "Podaj kod weryfikacji dwuetapowej, aby dodać dostępnych pracowników",
    codeForLicences: "Podaj kod weryfikacji dwuetapowej, aby dodać licencje",
    reopen: {
      company: "Zmień dane firmy",
      where_you_serve: "Zmień, gdzie działasz",
      commitments: "Przejrzyj zobowiązanie",
      licences: "Zaktualizuj licencje",
    },
    ready: {
      title: "Wyślij firmę do sprawdzenia",
      againTitle: "Wyślij firmę ponownie",
      description: (name: string, days: number) =>
        `Nasz zespół sprawdza firmę ${name}, zanim pojawi się w katalogach partnerów. Sprawdzenie trwa zwykle ${plDays(days)}.`,
      infoRequested: {
        company: "Nasz zespół poprosił o więcej informacji o danych firmy. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
        where_you_serve:
          "Nasz zespół poprosił o więcej informacji o tym, gdzie działasz i co oferujesz. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
        commitments:
          "Nasz zespół poprosił o więcej informacji o zobowiązaniu „płaci pracodawca”. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
        licences: "Nasz zespół poprosił o więcej informacji o twoich licencjach. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
        none: "Nasz zespół poprosił o więcej informacji o twojej firmie. Sprawdź i zaktualizuj swoje dane, a potem wyślij firmę ponownie.",
      },
      messageFromTeam: "Wiadomość od naszego zespołu",
      availabilityHeading: "Dostępni pracownicy",
      availabilityText:
        "Pracownicy, których możesz teraz zapewnić, według zawodu i kraju pochodzenia, na przykład 40 spawaczy z Filipin. Pracodawcy znajdują cię właśnie po nich. Możesz ich w każdej chwili zmienić w profilu kadrowym.",
      availabilityTextStaffing:
        "Pracownicy, których możesz teraz zapewnić, według zawodu i kraju pochodzenia, na przykład 40 spawaczy z Filipin. Pracodawcy znajdują cię właśnie po nich. Możesz ich w każdej chwili zmienić w profilu kadrowym. Przed wysłaniem dodaj co najmniej jedną grupę.",
      agencyLicenceHeading: "Licencja agencji",
      recruitmentLicenceHeading: "Licencja rekrutacyjna",
      agencyLicenceText:
        "Agencja pracy tymczasowej potrzebuje przed wysłaniem co najmniej jednej ważnej licencji agencji: zezwolenia na kierowanie pracowników do pracodawców, na przykład niemieckiego zezwolenia na pracę tymczasową. Widzi je tylko nasz zespół.",
      recruitmentLicenceText:
        "Agencja rekrutacyjna potrzebuje przed wysłaniem co najmniej jednej ważnej licencji: licencji na rekrutację i pośrednictwo pracy, na przykład licencji Overseas Employment Promoter w Pakistanie lub licencji DMW na Filipinach. Widzi je tylko nasz zespół.",
      seeLicences: "Zobacz licencje w profilu kadrowym",
      memberSubmits: (name: string) => `Właściciel lub administrator firmy ${name} wysyła firmę do sprawdzenia.`,
    },
    pending: {
      title: "Firma czeka na sprawdzenie",
      description: (name: string, days: number) =>
        `Nasz zespół sprawdza firmę ${name}. Sprawdzenie trwa zwykle ${plDays(days)}. Do tego czasu firma nie jest widoczna dla pracodawców.`,
      descriptionListed: (name: string, days: number) =>
        `Nasz zespół sprawdza firmę ${name}. Sprawdzenie trwa zwykle ${plDays(days)}. Firma pozostaje na liście, gdy nasz zespół sprawdza zmianę.`,
      nextHeading: "Co możesz teraz zrobić",
      tiles: {
        profile: { title: "Uzupełnij profil kadrowy", text: "Sprawdź kraje i zawody, po których znajdą cię pracodawcy." },
        plan: { title: "Wybierz plan", text: "Porównaj plany dla swojej firmy." },
        invite: { title: "Zaproś swój zespół", text: "Wspólnie aktualizujcie profil i oferty." },
        dashboard: { title: "Przejdź do pulpitu", text: "Zobacz, na jakim etapie jest sprawdzenie." },
      },
    },
  },
  cs: {
    nextWhereYouServe: "Dále: kde působíte",
    nextWhatYouOffer: "Dále: co nabízíte",
    notOpen: (name: string) =>
      `Tento krok zatím není otevřený. Společnost ${name} je uložená a nebude zveřejněna, dokud nedokončíte nastavení a náš tým ji nezkontroluje. Vraťte se na tuto stránku a pokračujte.`,
    ownerChoosesOffer: (name: string) => `Vlastník nebo správce společnosti ${name} vybere, co nabízíte. Vraťte se na tuto stránku, až to udělá.`,
    ownerChoosesCountries: (name: string) =>
      `Vlastník nebo správce společnosti ${name} vybere země, kde působíte. Vraťte se na tuto stránku, až to udělá.`,
    companyDetails: {
      title: "Údaje o vaší společnosti",
      description: "Tyto údaje náš tým během kontroly prověří.",
      identifierHeading: "Identifikátor společnosti",
      identifierKinds: { registration_number: "Registrační číslo společnosti", vat_number: "DIČ", other: "Jiný identifikátor právnické osoby" },
      identifier: "Identifikátor",
      noIdentifier: "Zatím není zaznamenáno registrační číslo společnosti ani DIČ.",
      locked: "Nelze ho změnit, jakmile byla pro společnost zahájena platba.",
      ownerCorrects: "Opravíte ho zde.",
      otherCorrects: "Vlastník ho opravuje na této stránce.",
      backToReady: "Zpět na krok „Hotovo“",
    },
    whereYouServe: {
      title: "Kde působíte",
      description: "Zaměstnavatelé a náborové zakázky se k vám dostanou přes tyto země, ne přes vaši adresu. Vyberte je ze seznamu.",
    },
    whatYouOffer: {
      title: "Co nabízíte",
      description: "Zaměstnavatelé, náborové zakázky a adresáře vás najdou podle profesí, pro které nabíráte nebo dodáváte pracovníky. Vyberte je ze seznamu.",
    },
    commitments: {
      title: "Závazky",
      accepted: (name: string) =>
        `Společnost ${name} přijala závazek „platí zaměstnavatel“. Pracovníci nikdy neplatí poplatky za získání práce přes ${B}.`,
      outdated: (name: string) =>
        `Závazek „platí zaměstnavatel“ se změnil od doby, kdy ho společnost ${name} přijala. Pracovníci nikdy neplatí poplatky za získání práce přes ${B}, proto každá náborová společnost a agentura práce přijímá aktuální verzi.`,
      open: `Pracovníci nikdy neplatí poplatky za získání práce přes ${B}. Každá náborová společnost a agentura práce se k tomu zaváže, než je zveřejněna.`,
      draft: "Koncept - dosud neschválený právníkem. Níže uvedený závazek je koncept; přijímáte zobrazenou verzi.",
      continue: "Pokračovat",
      onlyOwner: (name: string) =>
        `Závazek může přijmout jen vlastník společnosti ${name}. Požádejte ho, aby se přihlásil a závazek přijal, a pak se vraťte na tuto stránku.`,
    },
    security: {
      owner: (name: string) =>
        `Jako vlastník společnosti ${name} budete spravovat její tým, fakturaci, náborové zakázky a uchazeče, proto ${B} před jejich otevřením žádá kód z ověřovací aplikace. Zabere to asi minutu.`,
      admin: (name: string) =>
        `Jako správce společnosti ${name} budete spravovat její tým, fakturaci, náborové zakázky a uchazeče, proto ${B} před jejich otevřením žádá kód z ověřovací aplikace. Zabere to asi minutu.`,
    },
    codeForWorkforce: "Zadejte kód dvoufázového ověření a přidejte dostupné pracovníky",
    codeForLicences: "Zadejte kód dvoufázového ověření a přidejte licence",
    reopen: {
      company: "Změnit údaje o společnosti",
      where_you_serve: "Změnit, kde působíte",
      commitments: "Zkontrolovat závazek",
      licences: "Aktualizovat licence",
    },
    ready: {
      title: "Odešlete společnost ke kontrole",
      againTitle: "Odešlete společnost znovu",
      description: (name: string, days: number) =>
        `Náš tým společnost ${name} zkontroluje, než ji zařadí do adresářů partnerů. Kontrola obvykle trvá ${csDays(days)}.`,
      infoRequested: {
        company: "Náš tým požádal o další informace k údajům o vaší společnosti. Zkontrolujte a aktualizujte tento krok a pak společnost odešlete znovu.",
        where_you_serve:
          "Náš tým požádal o další informace k tomu, kde působíte a co nabízíte. Zkontrolujte a aktualizujte tento krok a pak společnost odešlete znovu.",
        commitments:
          "Náš tým požádal o další informace k závazku „platí zaměstnavatel“. Zkontrolujte a aktualizujte tento krok a pak společnost odešlete znovu.",
        licences: "Náš tým požádal o další informace k vašim licencím. Zkontrolujte a aktualizujte tento krok a pak společnost odešlete znovu.",
        none: "Náš tým požádal o další informace o vaší společnosti. Zkontrolujte a aktualizujte své údaje a pak společnost odešlete znovu.",
      },
      messageFromTeam: "Zpráva od našeho týmu",
      availabilityHeading: "Vaši dostupní pracovníci",
      availabilityText:
        "Pracovníci, které můžete dodat hned, podle profese a země původu, například 40 svářečů z Filipín. Zaměstnavatelé vás podle nich najdou. Kdykoli je můžete změnit ve svém profilu pracovní síly.",
      availabilityTextStaffing:
        "Pracovníci, které můžete dodat hned, podle profese a země původu, například 40 svářečů z Filipín. Zaměstnavatelé vás podle nich najdou. Kdykoli je můžete změnit ve svém profilu pracovní síly. Před odesláním uveďte alespoň jednu skupinu.",
      agencyLicenceHeading: "Licence vaší agentury",
      recruitmentLicenceHeading: "Vaše náborová licence",
      agencyLicenceText:
        "Agentura práce potřebuje před odesláním alespoň jednu platnou licenci agentury: povolení, které vám umožňuje přidělovat pracovníky zaměstnavatelům, například německé povolení k agenturnímu zaměstnávání. Vidí ji jen náš tým.",
      recruitmentLicenceText:
        "Náborová společnost potřebuje před odesláním alespoň jednu platnou licenci: licenci k náboru a umisťování pracovníků, například licenci Overseas Employment Promoter v Pákistánu nebo licenci DMW na Filipínách. Vidí ji jen náš tým.",
      seeLicences: "Zobrazit licence v profilu pracovní síly",
      memberSubmits: (name: string) => `Společnost ${name} odesílá ke kontrole její vlastník nebo správce.`,
    },
    pending: {
      title: "Vaše společnost čeká na kontrolu",
      description: (name: string, days: number) =>
        `Náš tým kontroluje společnost ${name}. Kontrola obvykle trvá ${csDays(days)}. Dokud neskončí, vaše společnost se zaměstnavatelům nezobrazuje.`,
      descriptionListed: (name: string, days: number) =>
        `Náš tým kontroluje společnost ${name}. Kontrola obvykle trvá ${csDays(days)}. Během kontroly změny zůstává vaše společnost zveřejněná.`,
      nextHeading: "Co můžete udělat teď",
      tiles: {
        profile: { title: "Doplňte profil pracovní síly", text: "Zkontrolujte země a profese, podle kterých vás zaměstnavatelé najdou." },
        plan: { title: "Vyberte tarif", text: "Porovnejte tarify pro svou společnost." },
        invite: { title: "Pozvěte svůj tým", text: "Udržujte společně profil a nabídky aktuální." },
        dashboard: { title: "Přejít na přehled", text: "Podívejte se, jak daleko je kontrola." },
      },
    },
  },
  de: {
    nextWhereYouServe: "Weiter: Wo Sie tätig sind",
    nextWhatYouOffer: "Weiter: Was Sie anbieten",
    notOpen: (name: string) =>
      `Dieser Schritt ist noch nicht freigeschaltet. ${name} ist gespeichert, und Ihr Unternehmen wird erst gelistet, wenn Sie die Einrichtung abgeschlossen haben und unser Team es geprüft hat. Kehren Sie auf diese Seite zurück, um fortzufahren.`,
    ownerChoosesOffer: (name: string) =>
      `Der Inhaber oder ein Administrator von ${name} wählt aus, was Sie anbieten. Kehren Sie auf diese Seite zurück, wenn das erledigt ist.`,
    ownerChoosesCountries: (name: string) =>
      `Der Inhaber oder ein Administrator von ${name} wählt die Länder aus, in denen Sie tätig sind. Kehren Sie auf diese Seite zurück, wenn das erledigt ist.`,
    companyDetails: {
      title: "Ihre Unternehmensdaten",
      description: "Diese Angaben prüft unser Team im Rahmen der Prüfung.",
      identifierHeading: "Unternehmenskennung",
      identifierKinds: { registration_number: "Handelsregisternummer", vat_number: "USt-IdNr.", other: "Andere Kennung der juristischen Person" },
      identifier: "Kennung",
      noIdentifier: "Es ist noch keine Handelsregisternummer oder USt-IdNr. hinterlegt.",
      locked: "Sie kann nicht mehr geändert werden, sobald für das Unternehmen eine Zahlung begonnen wurde.",
      ownerCorrects: "Sie korrigieren sie hier.",
      otherCorrects: "Der Inhaber korrigiert sie auf dieser Seite.",
      backToReady: "Zurück zu „Fertig“",
    },
    whereYouServe: {
      title: "Wo Sie tätig sind",
      description: "Arbeitgeber und Personalaufträge erreichen Sie über diese Länder, nicht über Ihre Adresse. Wählen Sie sie aus der Liste.",
    },
    whatYouOffer: {
      title: "Was Sie anbieten",
      description:
        "Arbeitgeber, Personalaufträge und die Verzeichnisse finden Sie über die Berufe, für die Sie vermitteln oder Arbeitskräfte überlassen. Wählen Sie sie aus der Liste.",
    },
    commitments: {
      title: "Verpflichtungen",
      accepted: (name: string) =>
        `${name} hat die Verpflichtung „Arbeitgeber zahlt“ akzeptiert. Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen.`,
      outdated: (name: string) =>
        `Die Verpflichtung „Arbeitgeber zahlt“ hat sich geändert, seit ${name} sie akzeptiert hat. Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen, daher akzeptiert jeder Personalvermittler und jedes Zeitarbeitsunternehmen die aktuelle Version.`,
      open: `Arbeitskräfte zahlen nie Gebühren, um über ${B} eine Stelle zu bekommen. Jeder Personalvermittler und jedes Zeitarbeitsunternehmen verpflichtet sich dazu, bevor es gelistet wird.`,
      draft: "Entwurf - noch nicht von Rechtsberatern freigegeben. Die folgende Verpflichtung ist ein Entwurf; Sie akzeptieren die angezeigte Version.",
      continue: "Weiter",
      onlyOwner: (name: string) =>
        `Nur der Inhaber von ${name} kann die Verpflichtung akzeptieren. Bitten Sie ihn, sich anzumelden und sie zu akzeptieren, und kehren Sie dann auf diese Seite zurück.`,
    },
    security: {
      owner: (name: string) =>
        `Als Inhaber von ${name} verwalten Sie das Team, die Abrechnung, die Personalaufträge und die Kandidaten, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
      admin: (name: string) =>
        `Als Administrator von ${name} verwalten Sie das Team, die Abrechnung, die Personalaufträge und die Kandidaten, daher fragt ${B} nach einem Code aus einer Authenticator-App, bevor Sie diese öffnen. Das dauert etwa eine Minute.`,
    },
    codeForWorkforce: "Geben Sie Ihren Bestätigungscode ein, um Ihre verfügbaren Arbeitskräfte hinzuzufügen",
    codeForLicences: "Geben Sie Ihren Bestätigungscode ein, um Ihre Lizenzen hinzuzufügen",
    reopen: {
      company: "Unternehmensdaten ändern",
      where_you_serve: "Ändern, wo Sie tätig sind",
      commitments: "Verpflichtung prüfen",
      licences: "Lizenzen aktualisieren",
    },
    ready: {
      title: "Reichen Sie Ihr Unternehmen zur Prüfung ein",
      againTitle: "Reichen Sie Ihr Unternehmen erneut ein",
      description: (name: string, days: number) =>
        `Unser Team prüft ${name}, bevor es in den Partnerverzeichnissen gelistet wird. Eine Prüfung dauert in der Regel ${deDays(days)}.`,
      infoRequested: {
        company:
          "Unser Team hat weitere Angaben zu Ihren Unternehmensdaten angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
        where_you_serve:
          "Unser Team hat weitere Angaben dazu angefordert, wo Sie tätig sind und was Sie anbieten. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
        commitments:
          "Unser Team hat weitere Angaben zur Verpflichtung „Arbeitgeber zahlt“ angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
        licences:
          "Unser Team hat weitere Angaben zu Ihren Lizenzen angefordert. Prüfen und aktualisieren Sie diesen Schritt und reichen Sie Ihr Unternehmen dann erneut ein.",
        none: "Unser Team hat weitere Angaben zu Ihrem Unternehmen angefordert. Prüfen und aktualisieren Sie Ihre Angaben und reichen Sie Ihr Unternehmen dann erneut ein.",
      },
      messageFromTeam: "Nachricht von unserem Team",
      availabilityHeading: "Ihre verfügbaren Arbeitskräfte",
      availabilityText:
        "Die Arbeitskräfte, die Sie jetzt überlassen können, nach Beruf und Herkunftsland, zum Beispiel 40 Schweißer von den Philippinen. Arbeitgeber finden Sie über diese Angaben. Sie können sie jederzeit in Ihrem Personalprofil ändern.",
      availabilityTextStaffing:
        "Die Arbeitskräfte, die Sie jetzt überlassen können, nach Beruf und Herkunftsland, zum Beispiel 40 Schweißer von den Philippinen. Arbeitgeber finden Sie über diese Angaben. Sie können sie jederzeit in Ihrem Personalprofil ändern. Erfassen Sie vor dem Einreichen mindestens eine Gruppe.",
      agencyLicenceHeading: "Ihre Agenturlizenz",
      recruitmentLicenceHeading: "Ihre Vermittlungslizenz",
      agencyLicenceText:
        "Ein Zeitarbeitsunternehmen braucht vor dem Einreichen mindestens eine gültige Agenturlizenz: die Erlaubnis, Arbeitskräfte an Arbeitgeber zu überlassen, etwa eine deutsche Erlaubnis zur Arbeitnehmerüberlassung. Nur unser Team sieht sie.",
      recruitmentLicenceText:
        "Ein Personalvermittler braucht vor dem Einreichen mindestens eine gültige Lizenz: die Lizenz, Arbeitskräfte anzuwerben und zu vermitteln, etwa eine Overseas-Employment-Promoter-Lizenz in Pakistan oder eine DMW-Lizenz auf den Philippinen. Nur unser Team sieht sie.",
      seeLicences: "Lizenzen im Personalprofil ansehen",
      memberSubmits: (name: string) => `Der Inhaber oder ein Administrator von ${name} reicht das Unternehmen zur Prüfung ein.`,
    },
    pending: {
      title: "Ihr Unternehmen wartet auf die Prüfung",
      description: (name: string, days: number) =>
        `Unser Team prüft ${name}. Eine Prüfung dauert in der Regel ${deDays(days)}. Bis dahin wird Ihr Unternehmen Arbeitgebern nicht angezeigt.`,
      descriptionListed: (name: string, days: number) =>
        `Unser Team prüft ${name}. Eine Prüfung dauert in der Regel ${deDays(days)}. Ihr Unternehmen bleibt gelistet, während unser Team die Änderung prüft.`,
      nextHeading: "Was Sie jetzt tun können",
      tiles: {
        profile: { title: "Personalprofil vervollständigen", text: "Prüfen Sie die Länder und Berufe, über die Arbeitgeber Sie finden." },
        plan: { title: "Tarif wählen", text: "Vergleichen Sie die Tarife für Ihr Unternehmen." },
        invite: { title: "Team einladen", text: "Halten Sie Profil und Einträge gemeinsam aktuell." },
        dashboard: { title: "Zur Übersicht", text: "Sehen Sie, wie weit die Prüfung ist." },
      },
    },
  },
});
