import { formatCount } from "@/lib/i18n/format";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-labels";

export default {
  status: { draft: "Juodraštis", open: "Atviras", paused: "Pristabdytas", closed: "Uždarytas", filled: "Patenkintas" },
  statusNotices: {
    draft: "Juodraštis - partneriai jo nemato",
    open: "Atviras - partneriai gali atsakyti",
    paused: "Pristabdytas - partneriai negali atsakyti",
    closed: "Uždarytas - galutinai",
    filled: "Patenkintas - galutinai",
  },
  closeReasons: {
    filled: (date: string) => `Pažymėtas kaip patenkintas <time>${date}</time>.`,
    cancelled: (date: string) => `Uždarė jūsų įmonė <time>${date}</time>.`,
    expired: (date: string) => `Uždarytas automatiškai, kai <time>${date}</time> praėjo uždarymo data.`,
  },
  partnerNeeds: {
    none: "Ne, partnerių mums nereikia",
    recruitment: "Taip, įdarbinimo agentūros",
    staffing: "Taip, laikinojo įdarbinimo įmonės",
    both: "Taip, įdarbinimo agentūros ir laikinojo įdarbinimo įmonės",
  },
  workers: (count: number) =>
    `${formatCount(count, "lt")} ${plural("lt", count, { one: "darbuotojas", few: "darbuotojai", many: "darbuotojo", other: "darbuotojų" })}`,
  months: (count: number) =>
    `${formatCount(count, "lt")} ${plural("lt", count, { one: "mėnuo", few: "mėnesiai", many: "mėnesio", other: "mėnesių" })}`,
  years: (count: number) => `${formatCount(count, "lt")} ${plural("lt", count, { one: "metai", few: "metai", many: "metų", other: "metų" })}`,
} satisfies Translation<typeof en>;
