import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./job-orders-info";

export default {
  title: "Náborové zakázky",
  lead: "Zaměstnavatelé zveřejňují své požadavky na pracovní sílu jako náborové zakázky, například „Německo, 100 svářečů“, pro náborové společnosti a agentury práce, které mohou pracovníky dodat.",
  findHeading: "Najděte náborové zakázky",
  jobOrdersFor: "Náborové zakázky: <name></name>",
  employerPublishes:
    "Vaše společnost zveřejňuje náborové zakázky ze svých <link>požadavků na pracovní sílu</link>: při zveřejnění zvolte tržiště náborových zakázek.",
  forListed: "Náborové zakázky jsou určeny náborovým společnostem a agenturám práce uvedeným v adresářích partnerů.",
  signInToSee: "Přihlaste se za svou náborovou společnost nebo agenturu práce a uvidíte náborové zakázky, nebo svou společnost zaregistrujte.",
  signUpRecruitment: "Zaregistrovat se jako náborová společnost",
  signUpStaffing: "Zaregistrovat se jako agentura práce",
  whoSeesHeading: "Kdo vidí náborovou zakázku",
  whoSees:
    "Společnosti uvedené v adresářích partnerů vidí každou otevřenou náborovou zakázku. Ty s placeným tarifem pro partnery, které obsluhují její cílovou zemi a uvádějí jednu z jejích profesí, ji vidí celou; ostatní vidí název, místo určení a počet pracovníků a také to, co si mají doplnit do profilu.",
  newestFirst: "Nejnovější náborové zakázky jsou nahoře. Žádná společnost neplatí za to, aby zakázku viděla dříve nebo výše v seznamu.",
  nameHeading: "Název zaměstnavatele",
  employerName: (notNamed: string) =>
    `Zaměstnavatel si volí, zda se jeho název zobrazí. Jinak je v náborové zakázce uvedeno „${notNamed}“ spolu s odvětvím a místem určení, dokud zaměstnavatel společnost nepozve nebo nezařadí její nabídku do užšího výběru.`,
  emailHeading: "Nové náborové zakázky e-mailem",
  emailText: (setting: string) =>
    `Vlastníci a správci uvedené společnosti si mohou v nastavení oznámení zapnout „${setting}“: jeden e-mail za každou novou náborovou zakázku, kterou jejich společnost vidí celou, až do denního limitu.`,
} satisfies Translation<typeof en>;
