import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./workforce-commitment";

export default {
  label: "Od pracovníků nevybíráme žádné poplatky za nábor ani související náklady",
  required: "Chcete-li pokračovat, potvrďte závazek.",
  workersNeverPay: `Pracovníci nikdy neplatí poplatky za získání práce přes ${BRAND_NAME}`,
  blocked: {
    ownerOutdated:
      "Závazek „platí zaměstnavatel“ se změnil. Přijměte aktualizovanou verzi, aby vaše společnost mohla znovu podávat nabídky na náborové zakázky a předkládat kandidáty.",
    owner: "Přijměte závazek „platí zaměstnavatel“, aby vaše společnost mohla podávat nabídky na náborové zakázky a předkládat kandidáty.",
    memberOutdated:
      "Než budete moci podávat nabídky na náborové zakázky nebo předkládat kandidáty, musí vlastník přijmout aktualizovaný závazek.",
    member:
      "Než budete moci podávat nabídky na náborové zakázky nebo předkládat kandidáty, musí vlastník přijmout závazek „platí zaměstnavatel“.",
  },
  draft: "Návrh",
  version: (version: number, date: string) => `Verze ${version} · ${date}`,
  whatChanged: "Co se změnilo:",
  fullTextOf: (title: string) => `– dokument „${title}“ (otevře se na nové kartě)`,
  failureTitle: "Závazek se nepodařilo přijmout",
  saving: "Ukládání...",
  accept: "Přijmout závazek",
  acceptAndContinue: "Přijmout a pokračovat",
  accepted: "Závazek přijat",
  acceptedDescription: "Vaše společnost může znovu podávat nabídky na náborové zakázky a předkládat kandidáty.",
  reviewAndAccept: "Zkontrolovat a přijmout",
  changedTitle: "Závazek „platí zaměstnavatel“ se změnil",
  acceptTitle: "Přijměte závazek „platí zaměstnavatel“",
  meta: (title: string, version: number, date: string) => `${title}, verze ${version} · ${date}`,
  metaDraft: (title: string, version: number, date: string) =>
    `${title}, verze ${version} · ${date} · Návrh – zatím neschválený právníkem`,
  untilAccepted: "Dokud jej nepřijmete, vaše společnost nemůže podávat nabídky na náborové zakázky ani předkládat kandidáty.",
  notNow: "Teď ne",
  releaseOff: "Registrace náborových společností a agentur práce teď není otevřená.",
  suspended: "Tato organizace je pozastavena, proto nelze závazek přijmout.",
  changed: "Závazek se od otevření této stránky změnil. Načtěte stránku znovu, abyste si přečetli aktuální verzi.",
} satisfies Translation<typeof en>;
