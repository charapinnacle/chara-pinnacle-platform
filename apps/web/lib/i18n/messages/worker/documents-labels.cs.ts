import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./documents-labels";

export default {
  types: { cv: "Životopis", certificate: "Certifikát" },
  expired: "Platnost vypršela",
  expiresToday: "Platnost vyprší dnes",
  expiresInDays: (days: number) =>
    plural("cs", days, {
      one: `Platnost vyprší za ${days} den`,
      few: `Platnost vyprší za ${days} dny`,
      many: `Platnost vyprší za ${days} dne`,
      other: `Platnost vyprší za ${days} dní`,
    }),
  ready: "Připraveno",
  rejected: "Soubor odmítnut: nejde o platný soubor PDF, JPG nebo PNG, nebo neprošel antivirovou kontrolou",
  checking: "Soubor se kontroluje",
  notFinished: "Nahrávání nedokončeno",
  shareUnknown:
    "Nepodařilo se ověřit, zda je tento dokument sdílen. Pokud ano, jeho smazáním zaměstnavatelé ztratí přístup ke všem dokumentům sdíleným spolu s ním.",
  sharedWith: (count: number) =>
    plural("cs", count, {
      one: `Tento dokument je sdílen v ${count} žádosti. Jeho smazáním zaměstnavatelé ztratí přístup ke všem dokumentům sdíleným v této žádosti.`,
      other: `Tento dokument je sdílen v ${count} žádostech. Jeho smazáním zaměstnavatelé ztratí přístup ke všem dokumentům sdíleným v těchto žádostech.`,
    }),
} satisfies Translation<typeof en>;
