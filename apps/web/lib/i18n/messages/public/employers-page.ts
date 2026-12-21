import { defineMessages, plural } from "@/lib/i18n/messages";

// The For employers page. The facts say only what the code enforces: invitations by role within the team size of the plan
// (FR-A5, FR-G1), two-step verification for owners and administrators before applicants, the team, the company profile and
// billing (FR-A4; vacancy pages are not gated, FR-A4 AC3), documents opened through time-limited links and logged for the
// candidate (FR-B5), and reports (FR-F4) with moderation that needs a written statement of reasons (FR-C7). The access log
// merges openings within seconds, so nothing here says "every opening".
export const employersPageMessages = defineMessages({
  en: {
    eyebrow: "For employers",
    heading: "Hire from the Global Workforce Network.",
    lead: "Publish a vacancy, review every applicant in one pipeline and keep candidates informed at each stage.",
    seePricing: "See pricing",
    stepsEyebrow: "How hiring works",
    stepsTitle: "From vacancy to hire in three steps.",
    steps: [
      {
        title: "Publish a vacancy",
        text: "Set the location, pay, conditions, accommodation and visa support, and say whether local or international candidates are welcome.",
      },
      {
        title: "Review applicants in one pipeline",
        text: "Move each applicant through the stages, add notes for your team and shortlist where your plan includes it.",
      },
      { title: "Hire and keep everyone informed", text: "The candidate follows every stage of the application on their own dashboard." },
    ],
    factsEyebrow: "What you get",
    factsTitle: "Built for teams that hire together.",
    factsLabel: "What your organisation gets",
    facts: [
      { title: "Your team, with roles", text: "Invite colleagues as administrators or members, up to the team size of your plan." },
      {
        title: "Two-step verification",
        text: "Owners and administrators confirm a second step before they open applicants, the team, the company profile or billing.",
      },
      {
        title: "Documents opened safely",
        text: "Candidate documents open through time-limited links, and the candidate sees which organisation opened them.",
      },
      { title: "Reporting and moderation", text: "Anyone can report a vacancy, and the Trust & Safety team can hide it with a written reason." },
    ],
    pricing: "Pricing",
    perExcludingVat: (per: string) => `${per}, excluding VAT`,
    planName: (name: string) => `${name} plan.`,
    freeTrial: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free trial.`,
    higherPlans: "Higher plans are on the pricing page.",
    plansOnPricingPage: "The plans and their prices are on the pricing page.",
    seeAllPlans: "See all plans",
    readyToHire: "Ready to hire?",
  },
  lt: {
    eyebrow: "Darbdaviams",
    heading: "Samdykite iš pasaulinio darbo jėgos tinklo.",
    lead: "Paskelbkite darbo skelbimą, vertinkite visus kandidatus viename sraute ir informuokite juos kiekviename etape.",
    seePricing: "Žiūrėti kainas",
    stepsEyebrow: "Kaip vyksta samdymas",
    stepsTitle: "Nuo darbo skelbimo iki įdarbinimo per tris žingsnius.",
    steps: [
      {
        title: "Paskelbkite darbo skelbimą",
        text: "Nurodykite vietą, atlyginimą, sąlygas, apgyvendinimą ir pagalbą su viza bei tai, ar laukiate vietinių, ar užsienio kandidatų.",
      },
      {
        title: "Vertinkite kandidatus viename sraute",
        text: "Perkelkite kiekvieną kandidatą per etapus, rašykite pastabas komandai ir sudarykite trumpąjį sąrašą, jei tai įtraukta į jūsų planą.",
      },
      { title: "Įdarbinkite ir informuokite visus", text: "Kandidatas kiekvieną paraiškos etapą stebi savo suvestinėje." },
    ],
    factsEyebrow: "Ką gaunate",
    factsTitle: "Sukurta komandoms, kurios samdo kartu.",
    factsLabel: "Ką gauna jūsų organizacija",
    facts: [
      { title: "Jūsų komanda su vaidmenimis", text: "Pakvieskite kolegas kaip administratorius ar narius, kiek leidžia jūsų plano komandos dydis." },
      {
        title: "Dviejų veiksmų patvirtinimas",
        text: "Savininkai ir administratoriai patvirtina antrąjį veiksmą prieš atverdami kandidatus, komandą, įmonės profilį ar atsiskaitymus.",
      },
      {
        title: "Saugiai atveriami dokumentai",
        text: "Kandidatų dokumentai atveriami per laiko ribojamas nuorodas, o kandidatas mato, kuri organizacija juos atvėrė.",
      },
      {
        title: "Pranešimai ir moderavimas",
        text: "Bet kas gali pranešti apie darbo skelbimą, o pasitikėjimo ir saugumo komanda gali jį paslėpti nurodžiusi rašytinę priežastį.",
      },
    ],
    pricing: "Kainos",
    perExcludingVat: (per: string) => `${per}, be PVM`,
    planName: (name: string) => `Planas: ${name}.`,
    freeTrial: (days: number) =>
      `Nemokamas bandomasis laikotarpis – ${days} ${plural("lt", days, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}.`,
    higherPlans: "Aukštesnius planus rasite kainų puslapyje.",
    plansOnPricingPage: "Planus ir jų kainas rasite kainų puslapyje.",
    seeAllPlans: "Žiūrėti visus planus",
    readyToHire: "Pasiruošę samdyti?",
  },
  ar: {
    eyebrow: "لأصحاب العمل",
    heading: "وظّف من شبكة القوى العاملة العالمية.",
    lead: "انشر وظيفة، وراجع كل المتقدمين في مسار واحد، وأبقِ المرشحين على اطلاع في كل مرحلة.",
    seePricing: "اطّلع على الأسعار",
    stepsEyebrow: "كيف يتم التوظيف",
    stepsTitle: "من الوظيفة إلى التعيين في ثلاث خطوات.",
    steps: [
      {
        title: "انشر وظيفة",
        text: "حدّد الموقع والأجر والشروط والسكن ودعم التأشيرة، واذكر ما إذا كنت ترحب بالمرشحين المحليين أو الدوليين.",
      },
      {
        title: "راجع المتقدمين في مسار واحد",
        text: "انقل كل متقدم عبر المراحل، وأضف ملاحظات لفريقك، وأنشئ قائمة مختصرة إذا كانت باقتك تتضمن ذلك.",
      },
      { title: "وظّف وأبقِ الجميع على اطلاع", text: "يتابع المرشح كل مرحلة من مراحل طلبه في لوحة التحكم الخاصة به." },
    ],
    factsEyebrow: "ما تحصل عليه",
    factsTitle: "مصمَّم للفرق التي توظّف معًا.",
    factsLabel: "ما تحصل عليه مؤسستك",
    facts: [
      { title: "فريقك بأدوار محددة", text: "ادعُ زملاءك كمسؤولين أو أعضاء، حتى حجم الفريق الذي تتيحه باقتك." },
      { title: "التحقق بخطوتين", text: "يؤكد المالكون والمسؤولون خطوة ثانية قبل فتح المتقدمين أو الفريق أو ملف الشركة أو الفوترة." },
      { title: "فتح آمن للمستندات", text: "تُفتح مستندات المرشحين عبر روابط محدودة المدة، ويرى المرشح أي مؤسسة فتحتها." },
      { title: "الإبلاغ والإشراف", text: "يمكن لأي شخص الإبلاغ عن وظيفة، ويمكن لفريق الثقة والأمان إخفاؤها مع ذكر السبب كتابيًا." },
    ],
    pricing: "الأسعار",
    perExcludingVat: (per: string) => `${per}، غير شامل ضريبة القيمة المضافة`,
    planName: (name: string) => `باقة ${name}.`,
    freeTrial: (days: number) =>
      `فترة تجريبية مجانية مدتها ${days} ${plural("ar", days, { zero: "يوم", one: "يوم", two: "يومان", few: "أيام", many: "يومًا", other: "يوم" })}.`,
    higherPlans: "الباقات الأعلى موجودة في صفحة الأسعار.",
    plansOnPricingPage: "الباقات وأسعارها موجودة في صفحة الأسعار.",
    seeAllPlans: "عرض كل الباقات",
    readyToHire: "هل أنت مستعد للتوظيف؟",
  },
  pl: {
    eyebrow: "Dla pracodawców",
    heading: "Zatrudniaj z globalnej sieci pracy.",
    lead: "Opublikuj ofertę, oceniaj wszystkich kandydatów w jednym procesie i informuj ich na każdym etapie.",
    seePricing: "Zobacz cennik",
    stepsEyebrow: "Jak wygląda zatrudnianie",
    stepsTitle: "Od oferty do zatrudnienia w trzech krokach.",
    steps: [
      {
        title: "Opublikuj ofertę",
        text: "Określ miejsce pracy, wynagrodzenie, warunki, zakwaterowanie i wsparcie wizowe oraz to, czy zapraszasz kandydatów lokalnych, czy z zagranicy.",
      },
      {
        title: "Oceniaj kandydatów w jednym procesie",
        text: "Przesuwaj każdego kandydata przez kolejne etapy, dodawaj notatki dla zespołu i twórz krótką listę, jeśli obejmuje to twój plan.",
      },
      { title: "Zatrudniaj i informuj wszystkich", text: "Kandydat śledzi każdy etap aplikacji na własnym pulpicie." },
    ],
    factsEyebrow: "Co otrzymujesz",
    factsTitle: "Stworzone dla zespołów, które rekrutują razem.",
    factsLabel: "Co otrzymuje twoja organizacja",
    facts: [
      { title: "Twój zespół z rolami", text: "Zapraszaj współpracowników jako administratorów lub członków, do limitu wielkości zespołu w twoim planie." },
      {
        title: "Weryfikacja dwuetapowa",
        text: "Właściciele i administratorzy potwierdzają drugi krok, zanim otworzą kandydatów, zespół, profil firmy lub rozliczenia.",
      },
      {
        title: "Bezpieczne otwieranie dokumentów",
        text: "Dokumenty kandydatów otwierają się przez linki ważne przez ograniczony czas, a kandydat widzi, która organizacja je otworzyła.",
      },
      {
        title: "Zgłoszenia i moderacja",
        text: "Każdy może zgłosić ofertę, a zespół ds. zaufania i bezpieczeństwa może ją ukryć z pisemnym uzasadnieniem.",
      },
    ],
    pricing: "Cennik",
    perExcludingVat: (per: string) => `${per}, bez VAT`,
    planName: (name: string) => `Plan ${name}.`,
    freeTrial: (days: number) =>
      `Bezpłatny okres próbny: ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}.`,
    higherPlans: "Wyższe plany znajdziesz na stronie cennika.",
    plansOnPricingPage: "Plany i ich ceny znajdziesz na stronie cennika.",
    seeAllPlans: "Zobacz wszystkie plany",
    readyToHire: "Chcesz zatrudniać?",
  },
  cs: {
    eyebrow: "Pro zaměstnavatele",
    heading: "Najímejte z globální sítě pracovní síly.",
    lead: "Zveřejněte nabídku, posuzujte všechny uchazeče v jednom procesu a informujte je v každé fázi.",
    seePricing: "Zobrazit ceník",
    stepsEyebrow: "Jak probíhá nábor",
    stepsTitle: "Od nabídky k přijetí ve třech krocích.",
    steps: [
      {
        title: "Zveřejněte nabídku",
        text: "Uveďte místo, mzdu, podmínky, ubytování a podporu s vízem a to, zda vítáte místní, nebo zahraniční uchazeče.",
      },
      {
        title: "Posuzujte uchazeče v jednom procesu",
        text: "Posouvejte každého uchazeče jednotlivými fázemi, přidávejte poznámky pro svůj tým a vytvářejte užší výběr, pokud ho váš tarif zahrnuje.",
      },
      { title: "Přijímejte a informujte všechny", text: "Uchazeč sleduje každou fázi své žádosti ve vlastním přehledu." },
    ],
    factsEyebrow: "Co získáte",
    factsTitle: "Vytvořeno pro týmy, které nabírají společně.",
    factsLabel: "Co získá vaše organizace",
    facts: [
      { title: "Váš tým s rolemi", text: "Pozvěte kolegy jako správce nebo členy, až do velikosti týmu podle vašeho tarifu." },
      {
        title: "Dvoufázové ověření",
        text: "Vlastníci a správci potvrdí druhý krok, než otevřou uchazeče, tým, profil společnosti nebo fakturaci.",
      },
      {
        title: "Bezpečné otevírání dokumentů",
        text: "Dokumenty uchazečů se otevírají přes časově omezené odkazy a uchazeč vidí, která organizace je otevřela.",
      },
      {
        title: "Nahlašování a moderování",
        text: "Kdokoli může nahlásit nabídku práce a tým pro důvěru a bezpečnost ji může skrýt s písemným odůvodněním.",
      },
    ],
    pricing: "Ceník",
    perExcludingVat: (per: string) => `${per}, bez DPH`,
    planName: (name: string) => `Tarif ${name}.`,
    freeTrial: (days: number) =>
      `Zkušební období zdarma: ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}.`,
    higherPlans: "Vyšší tarify najdete na stránce ceníku.",
    plansOnPricingPage: "Tarify a jejich ceny najdete na stránce ceníku.",
    seeAllPlans: "Zobrazit všechny tarify",
    readyToHire: "Připraveni nabírat?",
  },
  de: {
    eyebrow: "Für Arbeitgeber",
    heading: "Stellen Sie aus dem globalen Arbeitskräftenetzwerk ein.",
    lead: "Veröffentlichen Sie eine Stelle, prüfen Sie alle Bewerber in einem Ablauf und halten Sie sie in jeder Phase auf dem Laufenden.",
    seePricing: "Preise ansehen",
    stepsEyebrow: "So funktioniert die Einstellung",
    stepsTitle: "Von der Stelle zur Einstellung in drei Schritten.",
    steps: [
      {
        title: "Stelle veröffentlichen",
        text: "Legen Sie Ort, Vergütung, Bedingungen, Unterkunft und Visa-Unterstützung fest und geben Sie an, ob lokale oder internationale Bewerber willkommen sind.",
      },
      {
        title: "Bewerber in einem Ablauf prüfen",
        text: "Führen Sie jeden Bewerber durch die Phasen, ergänzen Sie Notizen für Ihr Team und erstellen Sie eine Shortlist, wenn Ihr Tarif sie enthält.",
      },
      { title: "Einstellen und alle informieren", text: "Der Bewerber verfolgt jede Phase seiner Bewerbung in seiner eigenen Übersicht." },
    ],
    factsEyebrow: "Was Sie bekommen",
    factsTitle: "Gemacht für Teams, die gemeinsam einstellen.",
    factsLabel: "Was Ihre Organisation bekommt",
    facts: [
      { title: "Ihr Team mit Rollen", text: "Laden Sie Kollegen als Administratoren oder Mitglieder ein, bis zur Teamgröße Ihres Tarifs." },
      {
        title: "Zweistufige Verifizierung",
        text: "Inhaber und Administratoren bestätigen einen zweiten Schritt, bevor sie Bewerber, das Team, das Unternehmensprofil oder die Abrechnung öffnen.",
      },
      {
        title: "Dokumente sicher öffnen",
        text: "Bewerberdokumente öffnen sich über zeitlich begrenzte Links, und der Bewerber sieht, welche Organisation sie geöffnet hat.",
      },
      {
        title: "Meldungen und Moderation",
        text: "Jeder kann eine Stelle melden, und das Team für Vertrauen und Sicherheit kann sie mit schriftlicher Begründung ausblenden.",
      },
    ],
    pricing: "Preise",
    perExcludingVat: (per: string) => `${per}, zzgl. MwSt.`,
    planName: (name: string) => `Tarif ${name}.`,
    freeTrial: (days: number) => `${days} ${plural("de", days, { one: "Tag", other: "Tage" })} kostenlos testen.`,
    higherPlans: "Höhere Tarife finden Sie auf der Preisseite.",
    plansOnPricingPage: "Die Tarife und ihre Preise finden Sie auf der Preisseite.",
    seeAllPlans: "Alle Tarife ansehen",
    readyToHire: "Bereit einzustellen?",
  },
});
