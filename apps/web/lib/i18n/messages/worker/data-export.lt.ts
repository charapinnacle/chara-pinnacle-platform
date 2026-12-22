import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./data-export";

export default {
  title: "Atsisiųsti mano duomenis",
  sectionTitle: "Jūsų duomenų kopija",
  sectionDescription:
    "Vienas failas su mūsų saugomais jūsų duomenimis: paskyra, profiliu, dokumentais, paraiškomis, sutikimais, pranešimais ir veikla, mašininiu būdu nuskaitomu formatu (JSON).",
  readyAnnouncement: "Jūsų duomenys paruošti atsisiųsti.",
  couldNotRequest: "Nepavyko užsakyti jūsų duomenų",
  takingAWhile: "Jūsų duomenų paruošimas užtrunka. Kai jie bus paruošti, atsiųsime el. laišką.",
  nextRequest: (date: string) => `Naują eksportą galėsite užsakyti nuo ${date}.`,
  confirmTitle: "Paruošti jūsų duomenų kopiją?",
  confirmBody:
    "Sudėsime jūsų duomenis į vieną failą. Tai gali užtrukti kelias minutes. Kai failas bus paruoštas, atsiųsime el. laišką, ir kelias dienas galėsite jį atsisiųsti čia.",
  cancel: "Atšaukti",
  preparingToast: "Ruošiame jūsų duomenis",
  prepare: "Paruošti mano duomenis",
  yourExports: "Jūsų eksportai",
  noExports: "Eksportų dar nėra",
  noExportsDescription: "Užsakyta kopija čia atsiras, kai bus paruošta.",
  couldNotDownload: "Nepavyko atsisiųsti jūsų duomenų",
  requestedOn: (date: string) => `Užsakyta ${date}`,
  availableUntil: (date: string) => `Galima atsisiųsti iki ${date}`,
  failed: "Ruošiant šią kopiją įvyko klaida. Užsakykite naują.",
  willEmail: "Kai bus paruošta, atsiųsime el. laišką.",
  downloadStarting: "Atsisiuntimas pradedamas",
  download: "Atsisiųsti",
  exportOf: (date: string) => `${date} eksportą`,
  states: { preparing: "Ruošiama", ready: "Paruošta atsisiųsti", expired: "Nebegalioja", failed: "Nepavyko paruošti" },
  pending: "Eksportas jau ruošiamas. Kai jis bus paruoštas, atsiųsime el. laišką.",
  recent: "Neseniai jau užsakėte eksportą. Bandykite vėliau.",
  notIncluded: (count: number) =>
    plural("lt", count, {
      one: `${count} dokumentas neįtrauktas (žr. README.txt)`,
      few: `${count} dokumentai neįtraukti (žr. README.txt)`,
      many: `${count} dokumento neįtraukta (žr. README.txt)`,
      other: `${count} dokumentų neįtraukta (žr. README.txt)`,
    }),
  unavailable: "Duomenų eksportas šiuo metu negalimas.",
  noLongerAvailable: "Šis eksportas nebepasiekiamas. Užsakykite naują.",
  tooManyFiles: "Per trumpą laiką atidaryta per daug failų. Palaukite minutę ir bandykite dar kartą.",
} satisfies Translation<typeof en>;
