import { BRAND_NAME } from "@/lib/brand";
import { defineMessages } from "@/lib/i18n/messages";

const B = BRAND_NAME;

// The How it works page: the steps of each side in full.
export const howItWorksMessages = defineMessages({
  en: {
    title: `How ${B} works`,
    lead: "One place where workers find vacancies and employers find applicants.",
    forWorkers: "For workers",
    forEmployers: "For employers",
    workerSteps: [
      {
        title: "Create your profile",
        text: "Create an account and fill in your profile: occupation, skills, languages, experience and documents.",
      },
      { title: "Search vacancies", text: "Search open vacancies by country, occupation, industry, salary and more." },
      { title: "Apply", text: "Apply to a vacancy and choose which of your documents the employer may see." },
      { title: "Follow your application", text: "Follow each application on your journey tracker until the employer has decided." },
    ],
    employerSteps: [
      { title: "Register", text: "Register your organisation and invite your team." },
      { title: "Publish", text: "Publish a vacancy with its location, pay and conditions." },
      {
        title: "Review applicants",
        text: "Review the applicants, move them through the stages of your pipeline and shortlist the best.",
      },
      {
        title: "Choose a plan",
        text: "Choose a plan on the billing page of your organisation when you need more vacancies or team members.",
      },
    ],
  },
  lt: {
    title: `Kaip veikia ${B}`,
    lead: "Viena vieta, kur darbuotojai randa darbo skelbimus, o darbdaviai – kandidatus.",
    forWorkers: "Darbuotojams",
    forEmployers: "Darbdaviams",
    workerSteps: [
      {
        title: "Sukurkite profilį",
        text: "Susikurkite paskyrą ir užpildykite profilį: profesija, įgūdžiai, kalbos, patirtis ir dokumentai.",
      },
      { title: "Ieškokite darbo skelbimų", text: "Ieškokite laisvų darbo vietų pagal šalį, profesiją, sektorių, atlyginimą ir kitus kriterijus." },
      { title: "Pateikite paraišką", text: "Pateikite paraišką į darbo skelbimą ir pasirinkite, kuriuos dokumentus darbdavys galės matyti." },
      { title: "Stebėkite paraišką", text: "Stebėkite kiekvieną paraišką eigos sekiklyje, kol darbdavys priims sprendimą." },
    ],
    employerSteps: [
      { title: "Užsiregistruokite", text: "Užregistruokite savo organizaciją ir pakvieskite komandą." },
      { title: "Paskelbkite", text: "Paskelbkite darbo skelbimą su vieta, atlyginimu ir sąlygomis." },
      {
        title: "Vertinkite kandidatus",
        text: "Peržiūrėkite kandidatus, perkelkite juos per atrankos etapus ir atrinkite geriausius į trumpąjį sąrašą.",
      },
      {
        title: "Pasirinkite planą",
        text: "Pasirinkite planą savo organizacijos atsiskaitymų puslapyje, kai jums reikės daugiau darbo skelbimų ar komandos narių.",
      },
    ],
  },
  ar: {
    title: `كيف تعمل ${B}`,
    lead: "مكان واحد يجد فيه العمال الوظائف الشاغرة ويجد فيه أصحاب العمل المتقدمين.",
    forWorkers: "للعمال",
    forEmployers: "لأصحاب العمل",
    workerSteps: [
      { title: "أنشئ ملفك", text: "أنشئ حسابًا واملأ ملفك: المهنة والمهارات واللغات والخبرة والمستندات." },
      { title: "ابحث في الوظائف الشاغرة", text: "ابحث في الوظائف الشاغرة حسب البلد والمهنة والقطاع والراتب وغير ذلك." },
      { title: "قدّم طلبك", text: "قدّم على وظيفة واختر أي مستنداتك يمكن لصاحب العمل رؤيتها." },
      { title: "تابع طلبك", text: "تابع كل طلب في متتبع رحلتك حتى يتخذ صاحب العمل قراره." },
    ],
    employerSteps: [
      { title: "سجّل", text: "سجّل مؤسستك وادعُ فريقك." },
      { title: "انشر", text: "انشر وظيفة مع موقعها وأجرها وشروطها." },
      { title: "راجع المتقدمين", text: "راجع المتقدمين وانقلهم عبر مراحل مسار التوظيف لديك وضع الأفضل في القائمة المختصرة." },
      { title: "اختر باقة", text: "اختر باقة من صفحة الفوترة الخاصة بمؤسستك عندما تحتاج إلى مزيد من الوظائف أو أعضاء الفريق." },
    ],
  },
  pl: {
    title: `Jak działa ${B}`,
    lead: "Jedno miejsce, w którym pracownicy znajdują oferty pracy, a pracodawcy kandydatów.",
    forWorkers: "Dla pracowników",
    forEmployers: "Dla pracodawców",
    workerSteps: [
      { title: "Utwórz profil", text: "Załóż konto i uzupełnij profil: zawód, umiejętności, języki, doświadczenie i dokumenty." },
      { title: "Szukaj ofert pracy", text: "Przeszukuj aktualne oferty według kraju, zawodu, branży, wynagrodzenia i innych kryteriów." },
      { title: "Aplikuj", text: "Aplikuj na ofertę i wybierz, które dokumenty może zobaczyć pracodawca." },
      { title: "Śledź swoją aplikację", text: "Śledź każdą aplikację na swojej ścieżce postępów, aż pracodawca podejmie decyzję." },
    ],
    employerSteps: [
      { title: "Zarejestruj się", text: "Zarejestruj swoją organizację i zaproś zespół." },
      { title: "Opublikuj", text: "Opublikuj ofertę z miejscem pracy, wynagrodzeniem i warunkami." },
      {
        title: "Oceniaj kandydatów",
        text: "Przeglądaj kandydatów, przesuwaj ich przez etapy rekrutacji i wybieraj najlepszych na krótką listę.",
      },
      {
        title: "Wybierz plan",
        text: "Wybierz plan na stronie rozliczeń swojej organizacji, gdy potrzebujesz więcej ofert lub członków zespołu.",
      },
    ],
  },
  cs: {
    title: `Jak funguje ${B}`,
    lead: "Jedno místo, kde pracovníci najdou nabídky práce a zaměstnavatelé uchazeče.",
    forWorkers: "Pro pracovníky",
    forEmployers: "Pro zaměstnavatele",
    workerSteps: [
      { title: "Vytvořte si profil", text: "Založte si účet a vyplňte profil: profese, dovednosti, jazyky, praxe a dokumenty." },
      { title: "Hledejte nabídky práce", text: "Hledejte volná místa podle země, profese, odvětví, mzdy a dalších kritérií." },
      { title: "Podejte žádost", text: "Podejte žádost o nabídku práce a zvolte, které dokumenty smí zaměstnavatel vidět." },
      { title: "Sledujte svou žádost", text: "Sledujte každou žádost v přehledu průběhu, dokud zaměstnavatel nerozhodne." },
    ],
    employerSteps: [
      { title: "Zaregistrujte se", text: "Zaregistrujte svou organizaci a pozvěte svůj tým." },
      { title: "Zveřejněte", text: "Zveřejněte nabídku práce s místem, mzdou a podmínkami." },
      {
        title: "Posuzujte uchazeče",
        text: "Posuzujte uchazeče, posouvejte je fázemi výběrového procesu a ty nejlepší zařaďte do užšího výběru.",
      },
      {
        title: "Zvolte tarif",
        text: "Zvolte tarif na stránce fakturace své organizace, až budete potřebovat více nabídek nebo členů týmu.",
      },
    ],
  },
  de: {
    title: `So funktioniert ${B}`,
    lead: "Ein Ort, an dem Arbeitskräfte Stellen und Arbeitgeber Bewerber finden.",
    forWorkers: "Für Arbeitskräfte",
    forEmployers: "Für Arbeitgeber",
    workerSteps: [
      {
        title: "Profil erstellen",
        text: "Legen Sie ein Konto an und füllen Sie Ihr Profil aus: Beruf, Fähigkeiten, Sprachen, Erfahrung und Dokumente.",
      },
      { title: "Stellen suchen", text: "Suchen Sie offene Stellen nach Land, Beruf, Branche, Gehalt und mehr." },
      { title: "Bewerben", text: "Bewerben Sie sich auf eine Stelle und wählen Sie, welche Ihrer Dokumente der Arbeitgeber sehen darf." },
      { title: "Bewerbung verfolgen", text: "Verfolgen Sie jede Bewerbung in Ihrem Verlauf, bis der Arbeitgeber entschieden hat." },
    ],
    employerSteps: [
      { title: "Registrieren", text: "Registrieren Sie Ihre Organisation und laden Sie Ihr Team ein." },
      { title: "Veröffentlichen", text: "Veröffentlichen Sie eine Stelle mit Ort, Vergütung und Bedingungen." },
      {
        title: "Bewerber prüfen",
        text: "Prüfen Sie die Bewerber, führen Sie sie durch die Phasen Ihres Auswahlprozesses und setzen Sie die besten auf die Shortlist.",
      },
      {
        title: "Tarif wählen",
        text: "Wählen Sie auf der Abrechnungsseite Ihrer Organisation einen Tarif, wenn Sie mehr Stellen oder Teammitglieder brauchen.",
      },
    ],
  },
});
