import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner";

const B = BRAND_NAME;

const csDays = (days: number) =>
  plural("cs", days, { one: "jeden pracovní den", few: `${days} pracovní dny`, many: `${days} pracovního dne`, other: `${days} pracovních dnů` });

export default {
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
} satisfies Translation<typeof en>;
