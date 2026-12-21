import { defineMessages } from "@/lib/i18n/messages";

// The sentences of the ranking page that the pages of the job orders, Find Employers and Find Workers repeat under "How
// results are ordered". The English texts are those of lib/partners/ranking.ts, which the ranking page and its test read.
export const partnersRankingMessages = defineMessages({
  en: {
    jobOrders: {
      details:
        "Every listed company sees every job order, in the same order. It sees the full job order when it serves one of the job order's destination countries, lists one of its occupations and its plan includes job orders; otherwise it sees only the title, the destination and the number of workers, with what it is missing. This decides how much a company sees, never the order.",
      payment: "No employer can pay to place a job order higher, and the plan of the company looking never changes the order.",
    },
    findEmployers: {
      order:
        "The latest activity of each result comes first: for an employer, the newest publication of a job order or of a vacancy on its public page; for a job order listed on its own, its publication.",
      payment: "No employer can pay to appear higher, and the plan of the company searching decides only which filters it can use, never the order.",
    },
    findWorkers: {
      score:
        "The match score: one point for each field your keyword is found in (the occupation, the headline, the skills), and one point for each of the skills you chose that the worker lists. Without a keyword or skills, every worker scores the same.",
      updated: "The last time the worker changed a field their card shows, most recent first.",
      never:
        "No characteristic such as gender, age, nationality, religion or health is a filter or counts in the order. Whether your organisation pays, and its plan, decide only which filters it can use, never the order; workers never pay.",
    },
  },
  lt: {
    jobOrders: {
      details:
        "Kiekviena įtraukta įmonė mato kiekvieną darbo užsakymą ta pačia tvarka. Visą darbo užsakymą ji mato, kai aptarnauja vieną iš jo paskirties šalių, nurodo vieną iš jo profesijų ir jos plane yra darbo užsakymai; kitu atveju ji mato tik pavadinimą, paskirties šalį ir darbuotojų skaičių bei tai, ko jai trūksta. Tai lemia, kiek įmonė mato, bet niekada ne tvarką.",
      payment: "Joks darbdavys negali sumokėti, kad darbo užsakymas būtų aukščiau, o ieškančios įmonės planas niekada nekeičia tvarkos.",
    },
    findEmployers: {
      order:
        "Pirmiausia rodomi rezultatai su naujausia veikla: darbdavio – naujausias darbo užsakymo ar darbo skelbimo paskelbimas jo viešame puslapyje; atskirai rodomo darbo užsakymo – jo paskelbimas.",
      payment: "Joks darbdavys negali sumokėti, kad būtų rodomas aukščiau, o ieškančios įmonės planas lemia tik tai, kuriuos filtrus ji gali naudoti, bet niekada ne tvarką.",
    },
    findWorkers: {
      score:
        "Atitikties balas: vienas taškas už kiekvieną lauką, kuriame randamas jūsų raktažodis (profesija, antraštė, įgūdžiai), ir vienas taškas už kiekvieną jūsų pasirinktą įgūdį, kurį nurodo darbuotojas. Be raktažodžio ar įgūdžių visi darbuotojai gauna tą patį balą.",
      updated: "Paskutinis kartas, kai darbuotojas pakeitė lauką, rodomą jo kortelėje; naujausi pirmi.",
      never:
        "Jokia savybė, pavyzdžiui, lytis, amžius, pilietybė, religija ar sveikata, nėra filtras ir neturi įtakos tvarkai. Ar jūsų organizacija moka ir koks jos planas, lemia tik tai, kuriuos filtrus ji gali naudoti, bet niekada ne tvarką; darbuotojai niekada nemoka.",
    },
  },
  ar: {
    jobOrders: {
      details:
        "ترى كل شركة مدرجة كل طلبات العمالة بالترتيب نفسه. وترى طلب العمالة كاملًا إذا كانت تخدم أحد بلدان الوجهة فيه وتُدرج إحدى مهنه وتتضمن باقتها طلبات العمالة؛ وإلا فلا ترى إلا العنوان والوجهة وعدد العمال، مع ما ينقصها. ويحدد ذلك مقدار ما تراه الشركة، ولا يحدد الترتيب أبدًا.",
      payment: "لا يمكن لأي صاحب عمل أن يدفع لوضع طلب عمالة في مرتبة أعلى، ولا تغيّر باقة الشركة التي تتصفح الترتيب أبدًا.",
    },
    findEmployers: {
      order:
        "تأتي أولًا النتائج ذات النشاط الأحدث: لصاحب العمل، أحدث نشر لطلب عمالة أو لوظيفة على صفحته العامة؛ ولطلب العمالة المدرج وحده، وقت نشره.",
      payment: "لا يمكن لأي صاحب عمل أن يدفع ليظهر في مرتبة أعلى، ولا تحدد باقة الشركة التي تبحث إلا عوامل التصفية التي يمكنها استخدامها، ولا تحدد الترتيب أبدًا.",
    },
    findWorkers: {
      score:
        "درجة المطابقة: نقطة واحدة لكل حقل ترد فيه الكلمة المفتاحية التي أدخلتها (المهنة، والعنوان التعريفي، والمهارات)، ونقطة واحدة لكل مهارة اخترتها يُدرجها العامل. ومن دون كلمة مفتاحية أو مهارات، يحصل كل العمال على الدرجة نفسها.",
      updated: "آخر مرة غيّر فيها العامل حقلًا تعرضه بطاقته، والأحدث أولًا.",
      never:
        "لا تُعدّ أي سمة مثل الجنس أو العمر أو الجنسية أو الدين أو الصحة عامل تصفية، ولا تُحتسب في الترتيب. وما إذا كانت مؤسستك تدفع، وباقتها، لا يحددان إلا عوامل التصفية التي يمكنها استخدامها، ولا يحددان الترتيب أبدًا؛ ولا يدفع العمال أبدًا.",
    },
  },
  pl: {
    jobOrders: {
      details:
        "Każda firma z katalogu widzi każde zlecenie rekrutacyjne w tej samej kolejności. Pełne zlecenie widzi, gdy obsługuje jeden z jego krajów docelowych, podaje jeden z jego zawodów, a jej plan obejmuje zlecenia rekrutacyjne; w przeciwnym razie widzi tylko tytuł, kraj docelowy i liczbę pracowników oraz informację, czego jej brakuje. Decyduje to o tym, ile firma widzi, nigdy o kolejności.",
      payment: "Żaden pracodawca nie może zapłacić za wyższą pozycję zlecenia, a plan przeglądającej firmy nigdy nie zmienia kolejności.",
    },
    findEmployers: {
      order:
        "Najpierw pojawiają się wyniki z najnowszą aktywnością: dla pracodawcy najnowsza publikacja zlecenia rekrutacyjnego lub oferty pracy na jego publicznej stronie; dla zlecenia wyświetlanego osobno – jego publikacja.",
      payment: "Żaden pracodawca nie może zapłacić za wyższą pozycję, a plan wyszukującej firmy decyduje tylko o tym, z jakich filtrów może korzystać, nigdy o kolejności.",
    },
    findWorkers: {
      score:
        "Wynik dopasowania: jeden punkt za każde pole, w którym znaleziono twoje słowo kluczowe (zawód, nagłówek, umiejętności), i jeden punkt za każdą wybraną przez ciebie umiejętność, którą podaje pracownik. Bez słowa kluczowego i umiejętności każdy pracownik ma ten sam wynik.",
      updated: "Ostatni raz, gdy pracownik zmienił pole widoczne na jego karcie, od najnowszego.",
      never:
        "Żadna cecha, taka jak płeć, wiek, obywatelstwo, religia czy zdrowie, nie jest filtrem ani nie wpływa na kolejność. To, czy twoja organizacja płaci, i jej plan decydują tylko o tym, z jakich filtrów może korzystać, nigdy o kolejności; pracownicy nigdy nie płacą.",
    },
  },
  cs: {
    jobOrders: {
      details:
        "Každá zařazená společnost vidí každou náborovou zakázku ve stejném pořadí. Celou zakázku vidí, když obsluhuje jednu z jejích cílových zemí, uvádí jednu z jejích profesí a její tarif zahrnuje náborové zakázky; jinak vidí jen název, cílovou zemi a počet pracovníků spolu s tím, co jí chybí. To rozhoduje o tom, kolik společnost vidí, nikdy o pořadí.",
      payment: "Žádný zaměstnavatel si nemůže zaplatit vyšší umístění zakázky a tarif prohlížející společnosti pořadí nikdy nemění.",
    },
    findEmployers: {
      order:
        "Nejdříve se zobrazují výsledky s nejnovější aktivitou: u zaměstnavatele nejnovější zveřejnění náborové zakázky nebo nabídky práce na jeho veřejné stránce; u samostatně zobrazené zakázky její zveřejnění.",
      payment: "Žádný zaměstnavatel si nemůže zaplatit vyšší umístění a tarif hledající společnosti rozhoduje jen o tom, které filtry může používat, nikdy o pořadí.",
    },
    findWorkers: {
      score:
        "Skóre shody: jeden bod za každé pole, ve kterém se najde vaše klíčové slovo (profese, titulek, dovednosti), a jeden bod za každou vámi zvolenou dovednost, kterou pracovník uvádí. Bez klíčového slova nebo dovedností mají všichni pracovníci stejné skóre.",
      updated: "Kdy pracovník naposledy změnil pole, které jeho karta zobrazuje, od nejnovějšího.",
      never:
        "Žádná vlastnost jako pohlaví, věk, státní příslušnost, náboženství nebo zdraví není filtrem ani se nezapočítává do pořadí. Zda vaše organizace platí a jaký má tarif, rozhoduje jen o tom, které filtry může používat, nikdy o pořadí; pracovníci nikdy neplatí.",
    },
  },
  de: {
    jobOrders: {
      details:
        "Jedes gelistete Unternehmen sieht jeden Personalauftrag in derselben Reihenfolge. Den vollständigen Auftrag sieht es, wenn es eines der Zielländer des Auftrags bedient, einen seiner Berufe nennt und sein Tarif Personalaufträge enthält; andernfalls sieht es nur den Titel, das Zielland und die Zahl der Arbeitskräfte sowie, was ihm fehlt. Das bestimmt, wie viel ein Unternehmen sieht, nie die Reihenfolge.",
      payment: "Kein Arbeitgeber kann bezahlen, um einen Personalauftrag höher zu platzieren, und der Tarif des suchenden Unternehmens ändert die Reihenfolge nie.",
    },
    findEmployers: {
      order:
        "Die neueste Aktivität jedes Ergebnisses kommt zuerst: bei einem Arbeitgeber die neueste Veröffentlichung eines Personalauftrags oder einer Stelle auf seiner öffentlichen Seite; bei einem für sich aufgeführten Personalauftrag dessen Veröffentlichung.",
      payment: "Kein Arbeitgeber kann bezahlen, um weiter oben zu erscheinen, und der Tarif des suchenden Unternehmens bestimmt nur, welche Filter es nutzen kann, nie die Reihenfolge.",
    },
    findWorkers: {
      score:
        "Der Übereinstimmungswert: ein Punkt für jedes Feld, in dem Ihr Suchbegriff vorkommt (Beruf, Überschrift, Fähigkeiten), und ein Punkt für jede von Ihnen gewählte Fähigkeit, die die Arbeitskraft angibt. Ohne Suchbegriff oder Fähigkeiten erhalten alle Arbeitskräfte denselben Wert.",
      updated: "Der Zeitpunkt, zu dem die Arbeitskraft zuletzt ein Feld geändert hat, das ihre Karte zeigt, die neuesten zuerst.",
      never:
        "Kein Merkmal wie Geschlecht, Alter, Staatsangehörigkeit, Religion oder Gesundheit ist ein Filter oder zählt für die Reihenfolge. Ob Ihre Organisation zahlt und ihr Tarif bestimmen nur, welche Filter sie nutzen kann, nie die Reihenfolge; Arbeitskräfte zahlen nie.",
    },
  },
});
