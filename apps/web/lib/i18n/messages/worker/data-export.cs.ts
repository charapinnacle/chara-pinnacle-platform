import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./data-export";

export default {
  title: "Stáhnout moje data",
  sectionTitle: "Kopie vašich dat",
  sectionDescription:
    "Jeden soubor s údaji, které o vás uchováváme: váš účet, profil, dokumenty, žádosti, souhlasy, oznámení a aktivita, ve strojově čitelném formátu (JSON).",
  readyAnnouncement: "Vaše data jsou připravena ke stažení.",
  couldNotRequest: "Vaše data se nepodařilo vyžádat",
  takingAWhile: "Příprava vašich dat chvíli trvá. Až budou připravena, pošleme vám e-mail.",
  nextRequest: (date: string) => `O nový export můžete požádat od ${date}.`,
  confirmTitle: "Připravit kopii vašich dat?",
  confirmBody: "Vaše data dáme do jednoho souboru. Může to trvat několik minut. Až bude hotový, pošleme vám e-mail a několik dní si ho pak můžete stáhnout zde.",
  cancel: "Zrušit",
  preparingToast: "Připravujeme vaše data",
  prepare: "Připravit moje data",
  yourExports: "Vaše exporty",
  noExports: "Zatím žádné exporty",
  noExportsDescription: "Vyžádaná kopie se zde zobrazí, až bude připravena.",
  couldNotDownload: "Vaše data se nepodařilo stáhnout",
  requestedOn: (date: string) => `Vyžádáno ${date}`,
  availableUntil: (date: string) => `K dispozici do ${date}`,
  failed: "Při přípravě této kopie se něco pokazilo. Požádejte o novou.",
  willEmail: "Až bude připravena, pošleme vám e-mail.",
  downloadStarting: "Stahování začíná",
  download: "Stáhnout",
  exportOf: (date: string) => `export z ${date}`,
  states: { preparing: "Připravuje se", ready: "Připraveno ke stažení", expired: "Platnost vypršela", failed: "Nepodařilo se připravit" },
  pending: "Export se již připravuje. Až bude hotový, pošleme vám e-mail.",
  recent: "Nedávno jste o export požádali. Zkuste to později.",
  notIncluded: (count: number) =>
    plural("cs", count, {
      one: `${count} dokument nebyl zahrnut (viz README.txt)`,
      few: `${count} dokumenty nebyly zahrnuty (viz README.txt)`,
      many: `${count} dokumentu nebylo zahrnuto (viz README.txt)`,
      other: `${count} dokumentů nebylo zahrnuto (viz README.txt)`,
    }),
  unavailable: "Export dat momentálně není k dispozici.",
  noLongerAvailable: "Tento export již není k dispozici. Požádejte o nový.",
  tooManyFiles: "Za krátkou dobu bylo otevřeno příliš mnoho souborů. Počkejte minutu a zkuste to znovu.",
} satisfies Translation<typeof en>;
