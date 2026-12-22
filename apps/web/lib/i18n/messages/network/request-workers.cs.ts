import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./request-workers";

export default {
  title: "Poptat pracovníky",
  lead: "Zaměstnavatelé žádají agenturu práce o pracovníky jedinou žádostí: povolání, počet pracovníků, místo a termín nástupu. Agentura práce odpoví v konverzaci na platformě.",
  howHeading: "Jak žádost funguje",
  steps: [
    "Otevřete profil agentury práce nebo náborové společnosti, která nabízí agenturní zaměstnávání.",
    "Zvolte Vyžádat pracovníky a vyplňte povolání, počet pracovníků, zemi a město a datum nástupu.",
    "Platforma uloží soukromý koncept požadavku a pozve k němu společnost. Až budete připraveni, dokončíte ho a zveřejníte.",
    "Společnost odpoví v konverzaci a po zveřejnění požadavku podá svou nabídku.",
  ],
  who: "Žádosti posílají vlastníci a správci zaměstnavatele s placeným tarifem. Každá žádost se počítá jako jedna zpráva tarifu.",
  findStaffing: "Najít partnery z agentur práce",
  fairHeading: "Férový nábor",
  fair: "Pracovníci nikdy neplatí poplatky za nábor ani související náklady. Agentury práce na platformě se k tomu zavázaly a žádosti se nikdy neptají na pohlaví, věk, státní příslušnost ani jiné osobní charakteristiky.",
} satisfies Translation<typeof en>;
