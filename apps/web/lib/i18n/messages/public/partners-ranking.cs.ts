import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./partners-ranking";

export default {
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
} satisfies Translation<typeof en>;
