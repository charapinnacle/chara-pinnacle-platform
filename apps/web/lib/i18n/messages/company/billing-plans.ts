import { defineMessages, plural } from "@/lib/i18n/messages";

// The plans as the billing pages state them: the status of a subscription, a price per billing interval, the dates that
// go with a live subscription and the six disclosures before the payment page (FR-G2, FR-R1 AC6). Plan names are product
// names and stay as they are. intervals: the billing interval of a plan record ("month"; "year" is not sold yet).
export const billingPlansMessages = defineMessages({
  en: {
    statuses: { trialing: "Trial", active: "Active", past_due: "Past due", canceled: "Cancelled", paused: "Paused" },
    intervals: {
      month: { per: "per month", every: "every month", fromTo: "from month to month" },
      year: { per: "per year", every: "every year", fromTo: "from year to year" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}, excluding VAT`,
    shortPriceLine: (pricePer: string) => `${pricePer} excl. VAT`,
    days: (count: number) => `${count} ${plural("en", count, { one: "day", other: "days" })}`,
    freeTrial: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free trial`,
    upgradeTo: (plan: string) => `Upgrade to ${plan}`,
    downgradeTo: (plan: string) => `Downgrade to ${plan}`,
    facts: {
      freeMonthUntil: (date: string) => `Free month until ${date}`,
      freeMonthNoCharge: "No card is needed and nothing is charged. Choose a plan to continue after that date.",
      trialEnds: (date: string) => `Trial ends ${date}`,
      paymentFailed: (date: string) => `Payment failed ${date}`,
      graceEnds: (date: string) => `Grace period ends ${date}`,
      paused: "Paused: the free plan applies until the subscription is resumed",
      ends: (date: string) => `Ends ${date}`,
      firstPayment: (price: string, date: string) => `First payment of ${price} excl. VAT on ${date}`,
      nextInvoice: (date: string) => `Next invoice ${date}`,
    },
    noCardTrial: "A new company gets its first month free on the smallest plan, without a card. Nothing is charged unless you choose a plan.",
    trialConversion: (plan: string) =>
      `When the trial ends, your subscription converts to the paid ${plan} plan and your payment method is charged automatically.`,
    disclosures: {
      trialPeriod: "Trial period",
      freeMonthLeft: (days: number) =>
        `${days} ${plural("en", days, { one: "day", other: "days" })} of your free first month ${plural("en", days, { one: "is", other: "are" })} left. Nothing is charged before it ends.`,
      trialFree: (days: number) => `${days} ${plural("en", days, { one: "day", other: "days" })} free, starting when you confirm your payment details.`,
      noTrial: "There is no free trial: a free trial has already been used for this company, so the first payment is due at once.",
      priceAfterTrial: "Price after the trial",
      price: "Price",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "Billing frequency",
      billedEvery: (every: string) => `Billed ${every}.`,
      automaticConversion: "Automatic conversion",
      startsAsPaid: (plan: string, every: string) => `Your subscription starts as the paid ${plan} plan and renews automatically ${every}.`,
      howToCancel: "How to cancel",
      cancelBeforeTrialEnds: "Open Manage billing on the billing page and cancel before the trial ends, and you are not charged.",
      cancelAnyTime: "Open Manage billing on the billing page to cancel at any time.",
      noCommitment: "No long-term commitment",
      noCommitmentText: (fromTo: string) =>
        `A card is needed to start. There is no long-term commitment: the subscription runs ${fromTo} until you cancel.`,
    },
  },
  lt: {
    statuses: { trialing: "Bandomasis laikotarpis", active: "Aktyvi", past_due: "Pradelstas mokėjimas", canceled: "Atšaukta", paused: "Pristabdyta" },
    intervals: {
      month: { per: "per mėnesį", every: "kas mėnesį", fromTo: "kas mėnesį" },
      year: { per: "per metus", every: "kas metus", fromTo: "kas metus" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}, be PVM`,
    shortPriceLine: (pricePer: string) => `${pricePer} be PVM`,
    days: (count: number) => `${count} ${plural("lt", count, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}`,
    freeTrial: (days: number) =>
      `${days} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })} nemokamas bandomasis laikotarpis`,
    upgradeTo: (plan: string) => `Pasirinkti aukštesnį planą „${plan}“`,
    downgradeTo: (plan: string) => `Pasirinkti žemesnį planą „${plan}“`,
    facts: {
      freeMonthUntil: (date: string) => `Nemokamas mėnuo iki ${date}`,
      freeMonthNoCharge: "Kortelės nereikia ir mokestis neimamas. Norėdami tęsti po šios datos, pasirinkite planą.",
      trialEnds: (date: string) => `Bandomasis laikotarpis baigiasi ${date}`,
      paymentFailed: (date: string) => `Mokėjimas nepavyko ${date}`,
      graceEnds: (date: string) => `Lengvatinis laikotarpis baigiasi ${date}`,
      paused: "Pristabdyta: kol prenumerata nebus atnaujinta, taikomas nemokamas planas",
      ends: (date: string) => `Baigiasi ${date}`,
      firstPayment: (price: string, date: string) => `Pirmasis mokėjimas – ${price} be PVM, ${date}`,
      nextInvoice: (date: string) => `Kita sąskaita: ${date}`,
    },
    noCardTrial:
      "Nauja įmonė pirmąjį mėnesį mažiausiu planu naudojasi nemokamai ir be kortelės. Mokestis imamas tik tada, jei pasirenkate planą.",
    trialConversion: (plan: string) =>
      `Pasibaigus bandomajam laikotarpiui, jūsų prenumerata tampa mokamu planu „${plan}“, o mokestis automatiškai nuskaičiuojamas jūsų mokėjimo būdu.`,
    disclosures: {
      trialPeriod: "Bandomasis laikotarpis",
      freeMonthLeft: (days: number) =>
        `Iš jūsų nemokamo pirmojo mėnesio liko ${days} ${plural("lt", days, { one: "diena", few: "dienos", many: "dienos", other: "dienų" })}. Kol jis nesibaigs, mokestis neimamas.`,
      trialFree: (days: number) =>
        `Nemokamai ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })} nuo tada, kai patvirtinsite mokėjimo duomenis.`,
      noTrial:
        "Nemokamo bandomojo laikotarpio nėra: ši įmonė jau pasinaudojo nemokamu bandomuoju laikotarpiu, todėl pirmasis mokėjimas atliekamas iš karto.",
      priceAfterTrial: "Kaina po bandomojo laikotarpio",
      price: "Kaina",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "Mokėjimų dažnumas",
      billedEvery: (every: string) => `Mokestis imamas ${every}.`,
      automaticConversion: "Automatinis perėjimas į mokamą planą",
      startsAsPaid: (plan: string, every: string) => `Jūsų prenumerata prasideda mokamu planu „${plan}“ ir automatiškai pratęsiama ${every}.`,
      howToCancel: "Kaip atšaukti",
      cancelBeforeTrialEnds:
        "Atsiskaitymų puslapyje atidarykite „Tvarkyti atsiskaitymą“ ir atšaukite prenumeratą prieš pasibaigiant bandomajam laikotarpiui – mokestis nebus nuskaičiuotas.",
      cancelAnyTime: "Atsiskaitymų puslapyje atidarykite „Tvarkyti atsiskaitymą“ ir atšaukite prenumeratą bet kada.",
      noCommitment: "Jokių ilgalaikių įsipareigojimų",
      noCommitmentText: (fromTo: string) =>
        `Norint pradėti, reikia kortelės. Ilgalaikio įsipareigojimo nėra: prenumerata pratęsiama ${fromTo}, kol ją atšauksite.`,
    },
  },
  ar: {
    statuses: { trialing: "فترة تجريبية", active: "نشط", past_due: "متأخر السداد", canceled: "ملغى", paused: "متوقف مؤقتًا" },
    intervals: {
      month: { per: "شهريًا", every: "كل شهر", fromTo: "شهرًا بشهر" },
      year: { per: "سنويًا", every: "كل سنة", fromTo: "سنة بسنة" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}، غير شامل ضريبة القيمة المضافة`,
    shortPriceLine: (pricePer: string) => `${pricePer} غير شامل ضريبة القيمة المضافة`,
    days: (count: number) =>
      plural("ar", count, { zero: `${count} يوم`, one: "يوم واحد", two: "يومان", few: `${count} أيام`, many: `${count} يومًا`, other: `${count} يوم` }),
    freeTrial: (days: number) =>
      `فترة تجريبية مجانية لمدة ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومين", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })}`,
    upgradeTo: (plan: string) => `الترقية إلى ${plan}`,
    downgradeTo: (plan: string) => `الانتقال إلى الباقة الأدنى ${plan}`,
    facts: {
      freeMonthUntil: (date: string) => `شهر مجاني حتى ${date}`,
      freeMonthNoCharge: "لا حاجة إلى بطاقة ولن يُخصم أي مبلغ. اختر باقة للاستمرار بعد هذا التاريخ.",
      trialEnds: (date: string) => `تنتهي الفترة التجريبية في ${date}`,
      paymentFailed: (date: string) => `فشل الدفع في ${date}`,
      graceEnds: (date: string) => `تنتهي فترة السماح في ${date}`,
      paused: "متوقف مؤقتًا: تُطبَّق الباقة المجانية حتى استئناف الاشتراك",
      ends: (date: string) => `ينتهي في ${date}`,
      firstPayment: (price: string, date: string) => `الدفعة الأولى بقيمة ${price} غير شامل ضريبة القيمة المضافة في ${date}`,
      nextInvoice: (date: string) => `الفاتورة التالية في ${date}`,
    },
    noCardTrial: "تحصل الشركة الجديدة على شهرها الأول مجانًا في أصغر باقة ودون بطاقة. لن يُخصم أي مبلغ ما لم تختر باقة.",
    trialConversion: (plan: string) =>
      `عند انتهاء الفترة التجريبية، يتحول اشتراكك إلى الباقة المدفوعة ${plan} ويُخصم المبلغ تلقائيًا من وسيلة الدفع الخاصة بك.`,
    disclosures: {
      trialPeriod: "الفترة التجريبية",
      freeMonthLeft: (days: number) =>
        `تبقّى ${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومان", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} من شهرك الأول المجاني. لن يُخصم أي مبلغ قبل انتهائه.`,
      trialFree: (days: number) =>
        `${plural("ar", days, { zero: `${days} يوم`, one: "يوم واحد", two: "يومان", few: `${days} أيام`, many: `${days} يومًا`, other: `${days} يوم` })} مجانًا، تبدأ عند تأكيد بيانات الدفع.`,
      noTrial: "لا توجد فترة تجريبية مجانية: استُخدمت فترة تجريبية مجانية لهذه الشركة من قبل، لذا تستحق الدفعة الأولى فورًا.",
      priceAfterTrial: "السعر بعد الفترة التجريبية",
      price: "السعر",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "دورية الفوترة",
      billedEvery: (every: string) => `تُصدر الفاتورة ${every}.`,
      automaticConversion: "التحويل التلقائي",
      startsAsPaid: (plan: string, every: string) => `يبدأ اشتراكك بالباقة المدفوعة ${plan} ويتجدد تلقائيًا ${every}.`,
      howToCancel: "طريقة الإلغاء",
      cancelBeforeTrialEnds: "افتح «إدارة الفوترة» في صفحة الفوترة وألغِ الاشتراك قبل انتهاء الفترة التجريبية، ولن يُخصم منك أي مبلغ.",
      cancelAnyTime: "افتح «إدارة الفوترة» في صفحة الفوترة لإلغاء الاشتراك في أي وقت.",
      noCommitment: "دون التزام طويل الأمد",
      noCommitmentText: (fromTo: string) => `يلزم وجود بطاقة للبدء. لا يوجد التزام طويل الأمد: يستمر الاشتراك ${fromTo} حتى تلغيه.`,
    },
  },
  pl: {
    statuses: { trialing: "Okres próbny", active: "Aktywna", past_due: "Zaległa płatność", canceled: "Anulowana", paused: "Wstrzymana" },
    intervals: {
      month: { per: "miesięcznie", every: "co miesiąc", fromTo: "z miesiąca na miesiąc" },
      year: { per: "rocznie", every: "co rok", fromTo: "z roku na rok" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}, bez podatku VAT`,
    shortPriceLine: (pricePer: string) => `${pricePer} netto (bez VAT)`,
    days: (count: number) => `${count} ${plural("pl", count, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}`,
    freeTrial: (days: number) => `${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} bezpłatnego okresu próbnego`,
    upgradeTo: (plan: string) => `Zmień plan na wyższy: ${plan}`,
    downgradeTo: (plan: string) => `Zmień plan na niższy: ${plan}`,
    facts: {
      freeMonthUntil: (date: string) => `Bezpłatny miesiąc do ${date}`,
      freeMonthNoCharge: "Karta nie jest potrzebna i nic nie jest pobierane. Wybierz plan, aby kontynuować po tej dacie.",
      trialEnds: (date: string) => `Okres próbny kończy się ${date}`,
      paymentFailed: (date: string) => `Płatność nie powiodła się ${date}`,
      graceEnds: (date: string) => `Okres karencji kończy się ${date}`,
      paused: "Wstrzymana: do wznowienia subskrypcji obowiązuje plan bezpłatny",
      ends: (date: string) => `Kończy się ${date}`,
      firstPayment: (price: string, date: string) => `Pierwsza płatność ${price} netto (bez VAT): ${date}`,
      nextInvoice: (date: string) => `Następna faktura: ${date}`,
    },
    noCardTrial: "Nowa firma otrzymuje pierwszy miesiąc w najmniejszym planie za darmo, bez karty. Nic nie jest pobierane, dopóki nie wybierzesz planu.",
    trialConversion: (plan: string) =>
      `Po zakończeniu okresu próbnego twoja subskrypcja zmienia się w płatny plan ${plan}, a opłata jest automatycznie pobierana z twojej metody płatności.`,
    disclosures: {
      trialPeriod: "Okres próbny",
      freeMonthLeft: (days: number) =>
        `Z bezpłatnego pierwszego miesiąca ${plural("pl", days, { one: "został", few: "zostały", many: "zostało", other: "zostało" })} ${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })}. Nic nie zostanie pobrane przed jego końcem.`,
      trialFree: (days: number) =>
        `${days} ${plural("pl", days, { one: "dzień", few: "dni", many: "dni", other: "dnia" })} za darmo, licząc od potwierdzenia danych płatności.`,
      noTrial: "Brak bezpłatnego okresu próbnego: ta firma wykorzystała już bezpłatny okres próbny, więc pierwsza płatność jest wymagana od razu.",
      priceAfterTrial: "Cena po okresie próbnym",
      price: "Cena",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "Częstotliwość rozliczeń",
      billedEvery: (every: string) => `Rozliczenie ${every}.`,
      automaticConversion: "Automatyczne przejście na płatny plan",
      startsAsPaid: (plan: string, every: string) => `Twoja subskrypcja zaczyna się od płatnego planu ${plan} i odnawia się automatycznie ${every}.`,
      howToCancel: "Jak anulować",
      cancelBeforeTrialEnds:
        "Otwórz „Zarządzaj rozliczeniami” na stronie rozliczeń i anuluj subskrypcję przed końcem okresu próbnego, a nic nie zostanie pobrane.",
      cancelAnyTime: "Otwórz „Zarządzaj rozliczeniami” na stronie rozliczeń, aby anulować subskrypcję w dowolnym momencie.",
      noCommitment: "Bez długoterminowego zobowiązania",
      noCommitmentText: (fromTo: string) =>
        `Do rozpoczęcia potrzebna jest karta. Nie ma długoterminowego zobowiązania: subskrypcja trwa ${fromTo}, dopóki jej nie anulujesz.`,
    },
  },
  cs: {
    statuses: { trialing: "Zkušební období", active: "Aktivní", past_due: "Po splatnosti", canceled: "Zrušeno", paused: "Pozastaveno" },
    intervals: {
      month: { per: "měsíčně", every: "každý měsíc", fromTo: "měsíc po měsíci" },
      year: { per: "ročně", every: "každý rok", fromTo: "rok po roce" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}, bez DPH`,
    shortPriceLine: (pricePer: string) => `${pricePer} bez DPH`,
    days: (count: number) => `${count} ${plural("cs", count, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
    freeTrial: (days: number) => `Zkušební období zdarma: ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}`,
    upgradeTo: (plan: string) => `Přejít na vyšší tarif ${plan}`,
    downgradeTo: (plan: string) => `Přejít na nižší tarif ${plan}`,
    facts: {
      freeMonthUntil: (date: string) => `Měsíc zdarma do ${date}`,
      freeMonthNoCharge: "Karta není potřeba a nic se neúčtuje. Chcete-li pokračovat i po tomto datu, vyberte tarif.",
      trialEnds: (date: string) => `Zkušební období končí ${date}`,
      paymentFailed: (date: string) => `Platba se nezdařila ${date}`,
      graceEnds: (date: string) => `Ochranná lhůta končí ${date}`,
      paused: "Pozastaveno: do obnovení předplatného platí bezplatný tarif",
      ends: (date: string) => `Končí ${date}`,
      firstPayment: (price: string, date: string) => `První platba ${price} bez DPH: ${date}`,
      nextInvoice: (date: string) => `Další faktura: ${date}`,
    },
    noCardTrial: "Nová společnost má první měsíc nejmenšího tarifu zdarma, bez karty. Nic se neúčtuje, dokud si nevyberete tarif.",
    trialConversion: (plan: string) =>
      `Po skončení zkušebního období se vaše předplatné změní na placený tarif ${plan} a platba se automaticky strhne z vaší platební metody.`,
    disclosures: {
      trialPeriod: "Zkušební období",
      freeMonthLeft: (days: number) =>
        `Z vašeho prvního měsíce zdarma ${plural("cs", days, { one: "zbývá", few: "zbývají", many: "zbývá", other: "zbývá" })} ${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })}. Před jeho koncem se nic neúčtuje.`,
      trialFree: (days: number) =>
        `${days} ${plural("cs", days, { one: "den", few: "dny", many: "dne", other: "dní" })} zdarma od chvíle, kdy potvrdíte platební údaje.`,
      noTrial: "Zkušební období zdarma není k dispozici: tato společnost už zkušební období zdarma využila, proto je první platba splatná ihned.",
      priceAfterTrial: "Cena po zkušebním období",
      price: "Cena",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "Frekvence fakturace",
      billedEvery: (every: string) => `Fakturováno ${every}.`,
      automaticConversion: "Automatický přechod na placený tarif",
      startsAsPaid: (plan: string, every: string) => `Vaše předplatné začíná jako placený tarif ${plan} a automaticky se obnovuje ${every}.`,
      howToCancel: "Jak zrušit",
      cancelBeforeTrialEnds:
        "Na stránce fakturace otevřete „Spravovat fakturaci“ a zrušte předplatné před koncem zkušebního období – nic vám nebude účtováno.",
      cancelAnyTime: "Na stránce fakturace otevřete „Spravovat fakturaci“ a předplatné kdykoli zrušte.",
      noCommitment: "Žádný dlouhodobý závazek",
      noCommitmentText: (fromTo: string) =>
        `K zahájení je potřeba karta. Neexistuje žádný dlouhodobý závazek: předplatné běží ${fromTo}, dokud ho nezrušíte.`,
    },
  },
  de: {
    statuses: { trialing: "Testphase", active: "Aktiv", past_due: "Zahlung überfällig", canceled: "Gekündigt", paused: "Pausiert" },
    intervals: {
      month: { per: "pro Monat", every: "monatlich", fromTo: "von Monat zu Monat" },
      year: { per: "pro Jahr", every: "jährlich", fromTo: "von Jahr zu Jahr" },
    },
    pricePer: (price: string, per: string) => `${price} ${per}`,
    priceLine: (pricePer: string) => `${pricePer}, zzgl. MwSt.`,
    shortPriceLine: (pricePer: string) => `${pricePer} zzgl. MwSt.`,
    days: (count: number) => `${count} ${plural("de", count, { one: "Tag", other: "Tage" })}`,
    freeTrial: (days: number) => `${days}-tägige kostenlose Testphase`,
    upgradeTo: (plan: string) => `Upgrade auf ${plan}`,
    downgradeTo: (plan: string) => `Downgrade auf ${plan}`,
    facts: {
      freeMonthUntil: (date: string) => `Kostenloser Monat bis ${date}`,
      freeMonthNoCharge: "Es wird keine Karte benötigt und nichts berechnet. Wählen Sie einen Tarif, um nach diesem Datum fortzufahren.",
      trialEnds: (date: string) => `Testphase endet am ${date}`,
      paymentFailed: (date: string) => `Zahlung fehlgeschlagen am ${date}`,
      graceEnds: (date: string) => `Nachfrist endet am ${date}`,
      paused: "Pausiert: Bis zur Fortsetzung des Abonnements gilt der kostenlose Tarif",
      ends: (date: string) => `Endet am ${date}`,
      firstPayment: (price: string, date: string) => `Erste Zahlung von ${price} zzgl. MwSt. am ${date}`,
      nextInvoice: (date: string) => `Nächste Rechnung am ${date}`,
    },
    noCardTrial:
      "Ein neues Unternehmen erhält den ersten Monat im kleinsten Tarif kostenlos und ohne Karte. Es wird nichts berechnet, solange Sie keinen Tarif wählen.",
    trialConversion: (plan: string) =>
      `Wenn die Testphase endet, wird Ihr Abonnement in den kostenpflichtigen Tarif ${plan} umgewandelt und Ihre Zahlungsmethode automatisch belastet.`,
    disclosures: {
      trialPeriod: "Testphase",
      freeMonthLeft: (days: number) =>
        `Von Ihrem kostenlosen ersten Monat ${plural("de", days, { one: "ist", other: "sind" })} noch ${days} ${plural("de", days, { one: "Tag", other: "Tage" })} übrig. Bis zu seinem Ende wird nichts berechnet.`,
      trialFree: (days: number) => `${days} ${plural("de", days, { one: "Tag", other: "Tage" })} kostenlos, ab der Bestätigung Ihrer Zahlungsdaten.`,
      noTrial:
        "Es gibt keine kostenlose Testphase: Für dieses Unternehmen wurde bereits eine kostenlose Testphase genutzt, daher ist die erste Zahlung sofort fällig.",
      priceAfterTrial: "Preis nach der Testphase",
      price: "Preis",
      priceText: (priceLine: string) => `${priceLine}.`,
      billingFrequency: "Abrechnungszeitraum",
      billedEvery: (every: string) => `Abrechnung ${every}.`,
      automaticConversion: "Automatische Umwandlung",
      startsAsPaid: (plan: string, every: string) =>
        `Ihr Abonnement beginnt als kostenpflichtiger Tarif ${plan} und verlängert sich automatisch ${every}.`,
      howToCancel: "So kündigen Sie",
      cancelBeforeTrialEnds:
        "Öffnen Sie auf der Abrechnungsseite „Abrechnung verwalten“ und kündigen Sie vor dem Ende der Testphase, dann wird Ihnen nichts berechnet.",
      cancelAnyTime: "Öffnen Sie auf der Abrechnungsseite „Abrechnung verwalten“, um jederzeit zu kündigen.",
      noCommitment: "Keine langfristige Bindung",
      noCommitmentText: (fromTo: string) =>
        `Zum Start wird eine Karte benötigt. Es gibt keine langfristige Bindung: Das Abonnement läuft ${fromTo}, bis Sie kündigen.`,
    },
  },
});
