import { formatCount } from "@/lib/i18n/format";
import { defineMessages, plural } from "@/lib/i18n/messages";

// Whether a partner can respond to a job order now, and the missing condition by name when it cannot.
export const responseEligibilityMessages = defineMessages({
  en: {
    heading: "Your eligibility to respond",
    responded: "Your company responded to this job order.",
    seeResponse: "See your response",
    canRespondUsage: (used: number, limit: number) =>
      `You can respond: ${formatCount(used, "en")} of ${formatCount(limit, "en")} responses used this month`,
    canRespond: "You can respond to this job order.",
    offerUpTo: (count: number) => `You can offer up to ${formatCount(count, "en")} ${plural("en", count, { one: "worker", other: "workers" })}.`,
    respond: "Respond",
    usedThisMonth: (used: number, limit: number) => `You have used ${formatCount(used, "en")} of ${formatCount(limit, "en")} responses this month.`,
    countRestarts: (date: string) => `The count starts again on ${date}.`,
    commitmentOwner: "The employer-pays commitment must be accepted by your company's owner before your company can respond.",
    plan: "Responding to job orders needs a paid partner plan.",
    choosePlan: "Choose a plan",
    ownersChoosePlan: "Your company's owners and admins choose the plan.",
    licence: (country: string) => `A licence for ${country} is required to respond to this job order.`,
    addLicence: "Add a licence",
    ownersAddLicences: "Your company's owners and admins add licences in the workforce profile.",
    cannotRespond: "Your company cannot respond to this job order at the moment.",
    notOpen: "This job order is not open to responses at the moment.",
  },
  lt: {
    heading: "Ar galite atsakyti",
    responded: "Jūsų įmonė atsakė į šį darbo užsakymą.",
    seeResponse: "Žiūrėti savo atsakymą",
    canRespondUsage: (used: number, limit: number) =>
      `Galite atsakyti: šį mėnesį panaudota atsakymų – ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}`,
    canRespond: "Galite atsakyti į šį darbo užsakymą.",
    offerUpTo: (count: number) =>
      `Galite pasiūlyti iki ${formatCount(count, "lt")} ${plural("lt", count, { one: "darbuotojo", few: "darbuotojų", many: "darbuotojo", other: "darbuotojų" })}.`,
    respond: "Atsakyti",
    usedThisMonth: (used: number, limit: number) =>
      `Šį mėnesį panaudojote atsakymų: ${formatCount(used, "lt")} iš ${formatCount(limit, "lt")}.`,
    countRestarts: (date: string) => `Skaičiavimas vėl prasidės ${date}.`,
    commitmentOwner: "Kad jūsų įmonė galėtų atsakyti, jos savininkas turi priimti įsipareigojimą „moka darbdavys“.",
    plan: "Norint atsakyti į darbo užsakymus, reikia mokamo partnerio plano.",
    choosePlan: "Pasirinkti planą",
    ownersChoosePlan: "Planą pasirenka jūsų įmonės savininkai ir administratoriai.",
    licence: (country: string) => `Norint atsakyti į šį darbo užsakymą, reikia licencijos šiai šaliai: ${country}.`,
    addLicence: "Pridėti licenciją",
    ownersAddLicences: "Licencijas darbuotojų profilyje prideda jūsų įmonės savininkai ir administratoriai.",
    cannotRespond: "Jūsų įmonė šiuo metu negali atsakyti į šį darbo užsakymą.",
    notOpen: "Į šį darbo užsakymą šiuo metu negalima atsakyti.",
  },
  ar: {
    heading: "أهليتك لتقديم عرض",
    responded: "قدّمت شركتك عرضًا على طلب العمالة هذا.",
    seeResponse: "عرض عرضك",
    canRespondUsage: (used: number, limit: number) =>
      `يمكنك تقديم عرض: استُخدم ${formatCount(used, "ar")} من أصل ${formatCount(limit, "ar")} من العروض المتاحة هذا الشهر`,
    canRespond: "يمكنك تقديم عرض على طلب العمالة هذا.",
    offerUpTo: (count: number) =>
      `يمكنك عرض ما يصل إلى ${plural("ar", count, {
        zero: `${formatCount(count, "ar")} عامل`,
        one: "عامل واحد",
        two: "عاملين",
        few: `${formatCount(count, "ar")} عمال`,
        many: `${formatCount(count, "ar")} عاملًا`,
        other: `${formatCount(count, "ar")} عامل`,
      })}.`,
    respond: "تقديم عرض",
    usedThisMonth: (used: number, limit: number) =>
      `استخدمت ${formatCount(used, "ar")} من أصل ${formatCount(limit, "ar")} من العروض المتاحة هذا الشهر.`,
    countRestarts: (date: string) => `يبدأ العدّ من جديد في ${date}.`,
    commitmentOwner: "يجب أن يوافق مالك شركتك على الالتزام بأن يدفع صاحب العمل قبل أن تتمكن شركتك من تقديم عروض.",
    plan: "يتطلب تقديم العروض على طلبات العمالة باقة شريك مدفوعة.",
    choosePlan: "اختيار باقة",
    ownersChoosePlan: "يختار مالكو شركتك ومسؤولوها الباقة.",
    licence: (country: string) => `يلزم ترخيص خاص بـ${country} لتقديم عرض على طلب العمالة هذا.`,
    addLicence: "إضافة ترخيص",
    ownersAddLicences: "يضيف مالكو شركتك ومسؤولوها التراخيص في ملف القوى العاملة.",
    cannotRespond: "لا يمكن لشركتك تقديم عرض على طلب العمالة هذا في الوقت الحالي.",
    notOpen: "طلب العمالة هذا لا يقبل العروض في الوقت الحالي.",
  },
  pl: {
    heading: "Czy możesz odpowiedzieć",
    responded: "Twoja firma odpowiedziała na to zlecenie rekrutacyjne.",
    seeResponse: "Zobacz swoją odpowiedź",
    canRespondUsage: (used: number, limit: number) =>
      `Możesz odpowiedzieć: w tym miesiącu wykorzystano ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} odpowiedzi`,
    canRespond: "Możesz odpowiedzieć na to zlecenie rekrutacyjne.",
    offerUpTo: (count: number) =>
      `Możesz zaoferować do ${formatCount(count, "pl")} ${plural("pl", count, { one: "pracownika", few: "pracowników", many: "pracowników", other: "pracownika" })}.`,
    respond: "Odpowiedz",
    usedThisMonth: (used: number, limit: number) =>
      `W tym miesiącu wykorzystano ${formatCount(used, "pl")} z ${formatCount(limit, "pl")} odpowiedzi.`,
    countRestarts: (date: string) => `Licznik zacznie się od nowa ${date}.`,
    commitmentOwner: "Zanim twoja firma będzie mogła odpowiadać, jej właściciel musi zaakceptować zobowiązanie „płaci pracodawca”.",
    plan: "Odpowiadanie na zlecenia rekrutacyjne wymaga płatnego planu partnera.",
    choosePlan: "Wybierz plan",
    ownersChoosePlan: "Plan wybierają właściciele i administratorzy twojej firmy.",
    licence: (country: string) => `Aby odpowiedzieć na to zlecenie rekrutacyjne, potrzebna jest licencja dla tego kraju: ${country}.`,
    addLicence: "Dodaj licencję",
    ownersAddLicences: "Licencje dodają w profilu kadrowym właściciele i administratorzy twojej firmy.",
    cannotRespond: "Twoja firma nie może teraz odpowiedzieć na to zlecenie rekrutacyjne.",
    notOpen: "To zlecenie rekrutacyjne nie przyjmuje teraz odpowiedzi.",
  },
  cs: {
    heading: "Můžete podat nabídku?",
    responded: "Vaše společnost na tuto náborovou zakázku podala nabídku.",
    seeResponse: "Zobrazit vaši nabídku",
    canRespondUsage: (used: number, limit: number) =>
      `Můžete podat nabídku: tento měsíc využito ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ${plural("cs", limit, { one: "nabídky", few: "nabídek", many: "nabídky", other: "nabídek" })}`,
    canRespond: "Na tuto náborovou zakázku můžete podat nabídku.",
    offerUpTo: (count: number) =>
      `Můžete nabídnout až ${formatCount(count, "cs")} ${plural("cs", count, { one: "pracovníka", few: "pracovníky", many: "pracovníka", other: "pracovníků" })}.`,
    respond: "Podat nabídku",
    usedThisMonth: (used: number, limit: number) =>
      `Tento měsíc jste využili ${formatCount(used, "cs")} z ${formatCount(limit, "cs")} ${plural("cs", limit, { one: "nabídky", few: "nabídek", many: "nabídky", other: "nabídek" })}.`,
    countRestarts: (date: string) => `Počítání začne znovu ${date}.`,
    commitmentOwner: "Než bude vaše společnost moci podávat nabídky, musí její vlastník přijmout závazek „platí zaměstnavatel“.",
    plan: "Podávání nabídek na náborové zakázky vyžaduje placený tarif pro partnery.",
    choosePlan: "Vybrat tarif",
    ownersChoosePlan: "Tarif vybírají vlastníci a správci vaší společnosti.",
    licence: (country: string) => `K podání nabídky na tuto náborovou zakázku je potřeba licence pro tuto zemi: ${country}.`,
    addLicence: "Přidat licenci",
    ownersAddLicences: "Licence přidávají v profilu pracovní síly vlastníci a správci vaší společnosti.",
    cannotRespond: "Vaše společnost teď nemůže na tuto náborovou zakázku podat nabídku.",
    notOpen: "Na tuto náborovou zakázku teď nelze podávat nabídky.",
  },
  de: {
    heading: "Ihre Berechtigung für ein Angebot",
    responded: "Ihr Unternehmen hat zu diesem Personalauftrag ein Angebot abgegeben.",
    seeResponse: "Ihr Angebot ansehen",
    canRespondUsage: (used: number, limit: number) =>
      `Sie können ein Angebot abgeben: ${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Angebot", other: "Angeboten" })} in diesem Monat genutzt`,
    canRespond: "Sie können zu diesem Personalauftrag ein Angebot abgeben.",
    offerUpTo: (count: number) =>
      `Sie können bis zu ${formatCount(count, "de")} ${plural("de", count, { one: "Arbeitskraft", other: "Arbeitskräfte" })} anbieten.`,
    respond: "Angebot abgeben",
    usedThisMonth: (used: number, limit: number) =>
      `Sie haben in diesem Monat ${formatCount(used, "de")} von ${formatCount(limit, "de")} ${plural("de", limit, { one: "Angebot", other: "Angeboten" })} genutzt.`,
    countRestarts: (date: string) => `Die Zählung beginnt am ${date} neu.`,
    commitmentOwner: "Der Inhaber Ihres Unternehmens muss die Verpflichtung „Arbeitgeber zahlt“ akzeptieren, bevor Ihr Unternehmen Angebote abgeben kann.",
    plan: "Für Angebote zu Personalaufträgen ist ein kostenpflichtiger Partner-Tarif erforderlich.",
    choosePlan: "Tarif wählen",
    ownersChoosePlan: "Die Inhaber und Administratoren Ihres Unternehmens wählen den Tarif.",
    licence: (country: string) => `Für ein Angebot zu diesem Personalauftrag ist eine Lizenz für ${country} erforderlich.`,
    addLicence: "Lizenz hinzufügen",
    ownersAddLicences: "Die Inhaber und Administratoren Ihres Unternehmens fügen Lizenzen im Personalprofil hinzu.",
    cannotRespond: "Ihr Unternehmen kann derzeit kein Angebot zu diesem Personalauftrag abgeben.",
    notOpen: "Für diesen Personalauftrag können derzeit keine Angebote abgegeben werden.",
  },
});
