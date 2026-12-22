import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./contact-requests-presentation";

export default {
  sentStatus: { pending: "Čeká na pracovníka", accepted: "Přijato", declined: "Odmítnuto", expired: "Bez odpovědi", withdrawn: "Staženo" },
  receivedStatus: { pending: "Čeká na vaši odpověď", accepted: "Přijato", declined: "Odmítnuto", expired: "Vypršela", withdrawn: "Stažena společností" },
  receivedNextSteps: {
    pending: "Přijměte, chcete-li této společnosti sdělit své jméno a příjmení a zahájit konverzaci, nebo odmítněte.",
    accepted: "Této společnosti jste sdělili své jméno. Pokračujte v konverzaci.",
    declined: "Odmítli jste. Tato společnost vás 90 dní nemůže znovu kontaktovat.",
    expired: "Neodpověděli jste do 30 dnů, proto byla žádost uzavřena. Nic nebylo sdíleno.",
    withdrawn: "Společnost tuto žádost stáhla. Nic nebylo sdíleno.",
  },
  sentNextSteps: {
    pending: "Pracovník rozhodne, zda vám sdělí své jméno. Dokud žádost čeká, můžete ji stáhnout.",
    accepted: "Pracovník vám sdělil své jméno. Pokračujte v konverzaci.",
    declined: (again: string) => `Pracovník žádost odmítl. ${again}`,
    expired: (days: number, again: string) =>
      `Pracovník neodpověděl během ${formatCount(days, "cs")} ${plural("cs", days, { one: "dne", few: "dnů", many: "dne", other: "dnů" })}. ${again}`,
    withdrawn: (again: string) => `Tuto žádost jste stáhli. ${again}`,
  },
  askAgainFrom: (date: string) => `Vaše organizace může tomuto pracovníkovi poslat novou žádost od ${date}.`,
  askAgainNow: "Novou žádost můžete poslat z vyhledávání pracovníků.",
  withdrawConfirm: (again: string) => `Pracovník na ni již nebude moci odpovědět. Tuto akci nelze vrátit. ${again}`,
  refusals: {
    declinedRecently: "Tento pracovník během posledních 90 dnů odmítl žádost vaší organizace.",
    alreadyAccepted: "Tento pracovník již přijal žádost vaší organizace. Pokračujte v sekci „Zprávy“.",
    sentRecently: "Vaše organizace již tomuto pracovníkovi během posledních 30 dnů poslala žádost.",
    perDay: "Vaše organizace dnes vyčerpala žádosti o kontakt. Zkuste to znovu zítra.",
    tooManyChanges: "Příliš mnoho změn v krátké době. Zkuste to prosím později.",
    directHiringBlocked: "Přímý nábor ze země tohoto pracovníka do cílové země není povolen, proto nelze žádost odeslat.",
    licensedPartnerRequired:
      "Nábor ze země tohoto pracovníka do cílové země vyžaduje licencovaného náborového partnera, proto vaše organizace nemůže pracovníka kontaktovat přímo.",
    notVisible: "Tento pracovník už ve vyhledávání pracovníků není viditelný.",
    jobNotOpen: "Nabídka práce již není otevřená. Vyberte jinou nebo pošlete žádost bez nabídky.",
    notInPlan: "Vyhledávání pracovníků je součástí placených tarifů.",
    findWorkersOff: "Vyhledávání pracovníků momentálně není dostupné.",
    noLongerWaitingForYou: "Tato žádost již nečeká na vaši odpověď.",
    notAvailable: "Tato žádost není k dispozici.",
    noLongerWaitingForWorker: "Tato žádost již nečeká na pracovníka.",
  },
} satisfies Translation<typeof en>;
