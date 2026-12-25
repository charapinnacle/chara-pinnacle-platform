import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./jobs-lifecycle";

export default {
  publish: { label: "Paskelbti", done: "Darbo skelbimas paskelbtas" },
  reopen: { label: "Atnaujinti", done: "Darbo skelbimas vėl aktyvus" },
  pause: { label: "Pristabdyti", done: "Darbo skelbimas pristabdytas" },
  close: {
    label: "Uždaryti",
    done: "Darbo skelbimas uždarytas",
    confirm: {
      title: "Uždaryti šį darbo skelbimą?",
      body: "Jis iš karto dingsta iš viešų puslapių ir nebepriima naujų paraiškų. Vėliau galėsite jį vėl atnaujinti.",
      button: "Uždaryti darbo skelbimą",
    },
  },
  fill: {
    label: "Pažymėti kaip užimtą",
    done: "Darbo skelbimas pažymėtas kaip užimtas",
    confirm: {
      title: "Pažymėti šį darbo skelbimą kaip užimtą?",
      body: "Tai galutinis veiksmas. Užimto darbo skelbimo nebegalima keisti, o iš viešų puslapių jis dingsta iš karto.",
      button: "Pažymėti kaip užimtą",
    },
  },
  staleOpen: (days: number) =>
    `Aktyvus ilgiau nei ${days} ${plural("lt", days, { one: "dieną", few: "dienas", many: "dienos", other: "dienų" })}`,
  inProgress: (count: number) =>
    plural("lt", count, {
      one: `${count} paraiška dar nagrinėjama`,
      few: `${count} paraiškos dar nagrinėjamos`,
      many: `${count} paraiškos dar nagrinėjama`,
      other: `${count} paraiškų dar nagrinėjama`,
    }),
  cityBeforePublishing: "Prieš paskelbdami įveskite miestą.",
  cityOfVacancy: "Įveskite darbo skelbimo miestą.",
} satisfies Translation<typeof en>;
