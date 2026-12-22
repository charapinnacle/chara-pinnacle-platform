import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./connections-forms";

export default {
  cancel: "Zrušit",
  messageOptional: "Zpráva (nepovinné)",
  invite: {
    button: "Pozvat k nabídce",
    buttonLabel: (worker: string) => `Pozvat k nabídce: ${worker}`,
    title: "Pozvánka k podání žádosti na nabídku práce",
    failure: "Pozvánka nebyla odeslána",
    sentTitle: "Pozvánka odeslána",
    sentDescription: "Pracovník může podat žádost z konverzace.",
    intro: "Pracovník uvidí nabídku práce s tlačítkem pro podání žádosti. Žádost se podává jako u každé nabídky: pracovník sám zvolí, co sdílí.",
    vacancy: "Nabídka práce",
    vacancyPlaceholder: "Vyberte otevřenou nabídku práce",
    submit: "Odeslat pozvánku",
  },
  inquiry: {
    button: "Poslat dotaz",
    to: (partner: string) => ` společnosti ${partner}`,
    title: (partner: string) => `Dotaz pro společnost ${partner}`,
    failure: "Dotaz nebyl odeslán",
    sentTitle: "Dotaz odeslán",
    sentDescription: (partner: string) => `Společnost ${partner} může odpovědět v konverzaci.`,
    openConversation: (partner: string) => `Otevřít konverzaci se společností ${partner}`,
    intro: (partner: string, sender: string) =>
      `Společnost ${partner} uvidí název „${sender}“ a váš dotaz a odpoví v konverzaci. Dotaz se počítá jako jedna zpráva vašeho tarifu.`,
    yourInquiry: "Váš dotaz",
    submit: "Poslat dotaz",
  },
  workforce: {
    button: "Vyžádat pracovníky",
    from: (partner: string) => ` od společnosti ${partner}`,
    title: (partner: string) => `Žádost o pracovníky pro společnost ${partner}`,
    failure: "Žádost o pracovníky nebyla odeslána",
    sentTitle: "Žádost o pracovníky odeslána",
    sentDescription: "Byl vytvořen koncept požadavku. Doplňte ho a zveřejněte, aby partner mohl podat nabídku.",
    intro: (partner: string) =>
      `Společnost ${partner} bude pozvána ke soukromému konceptu požadavku s těmito údaji a uvidí název vaší organizace. Může psát v konverzaci a nabídku podá, jakmile požadavek zveřejníte.`,
    occupation: "Povolání",
    occupationPlaceholder: "Vyberte povolání",
    noOccupation: "Žádné odpovídající povolání",
    quantity: "Počet pracovníků",
    destination: "Země výkonu práce",
    destinationPlaceholder: "Vyberte zemi",
    noCountry: "Žádná odpovídající země",
    city: "Město nebo region",
    cityPlaceholder: "Zadejte město nebo region",
    noSuggestion: "Žádný návrh",
    startDate: "Datum nástupu",
    submit: "Odeslat žádost",
  },
} satisfies Translation<typeof en>;
