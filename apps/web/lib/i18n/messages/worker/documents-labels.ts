import { defineMessages, plural } from "@/lib/i18n/messages";

// What a document's row says of it: its type, how soon it expires, the state of its virus check and, before a deletion, in
// how many applications it is shared. The passport, the dashboard and the employer's view of shared documents use them.
export const documentLabelMessages = defineMessages({
  en: {
    types: { cv: "CV", certificate: "Certificate" },
    expired: "Expired",
    expiresToday: "Expires today",
    expiresInDays: (days: number) => plural("en", days, { one: `Expires in ${days} day`, other: `Expires in ${days} days` }),
    ready: "Ready",
    rejected: "File rejected: not a valid PDF, JPG or PNG, or it failed the virus check",
    checking: "Checking the file",
    notFinished: "Upload not finished",
    shareUnknown:
      "We could not check whether this document is shared. If it is, deleting it ends the employers' access to all documents shared with it.",
    sharedWith: (count: number) =>
      plural("en", count, {
        one: `This document is shared with ${count} application. Deleting it ends the employers' access to all documents shared in it.`,
        other: `This document is shared with ${count} applications. Deleting it ends the employers' access to all documents shared in them.`,
      }),
  },
  lt: {
    types: { cv: "CV", certificate: "Sertifikatas" },
    expired: "Nebegalioja",
    expiresToday: "Baigia galioti šiandien",
    expiresInDays: (days: number) =>
      `Baigs galioti po ${days} ${plural("lt", days, { one: "dienos", few: "dienų", many: "dienos", other: "dienų" })}`,
    ready: "Paruošta",
    rejected: "Failas atmestas: tai netinkamas PDF, JPG ar PNG failas arba jis neišlaikė virusų patikros",
    checking: "Failas tikrinamas",
    notFinished: "Įkėlimas nebaigtas",
    shareUnknown:
      "Nepavyko patikrinti, ar šiuo dokumentu pasidalyta. Jei taip, jį ištrynus darbdaviai nebegalės pasiekti nė vieno kartu su juo pateikto dokumento.",
    sharedWith: (count: number) =>
      `Paraiškų, kuriose pasidalyta šiuo dokumentu: ${count}. Jį ištrynus darbdaviai nebegalės pasiekti nė vieno tose paraiškose pateikto dokumento.`,
  },
  ar: {
    types: { cv: "السيرة الذاتية", certificate: "شهادة" },
    expired: "منتهي الصلاحية",
    expiresToday: "تنتهي صلاحيته اليوم",
    expiresInDays: (days: number) =>
      plural("ar", days, {
        zero: `تنتهي صلاحيته خلال ${days} يوم`,
        one: "تنتهي صلاحيته خلال يوم واحد",
        two: "تنتهي صلاحيته خلال يومين",
        few: `تنتهي صلاحيته خلال ${days} أيام`,
        many: `تنتهي صلاحيته خلال ${days} يومًا`,
        other: `تنتهي صلاحيته خلال ${days} يوم`,
      }),
    ready: "جاهز",
    rejected: "تم رفض الملف: ليس ملف PDF أو JPG أو PNG صالحًا، أو لم يجتز فحص الفيروسات",
    checking: "جارٍ فحص الملف",
    notFinished: "لم يكتمل الرفع",
    shareUnknown: "تعذّر التحقق مما إذا كان هذا المستند مشاركًا. إن كان كذلك، فإن حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة معه.",
    sharedWith: (count: number) =>
      plural("ar", count, {
        zero: `هذا المستند مشارك في ${count} طلب توظيف. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيها.`,
        one: "هذا المستند مشارك في طلب توظيف واحد. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيه.",
        two: "هذا المستند مشارك في طلبي توظيف. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيهما.",
        few: `هذا المستند مشارك في ${count} طلبات توظيف. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيها.`,
        many: `هذا المستند مشارك في ${count} طلب توظيف. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيها.`,
        other: `هذا المستند مشارك في ${count} طلب توظيف. حذفه يُنهي وصول أصحاب العمل إلى جميع المستندات المشاركة فيها.`,
      }),
  },
  pl: {
    types: { cv: "CV", certificate: "Certyfikat" },
    expired: "Wygasł",
    expiresToday: "Wygasa dzisiaj",
    expiresInDays: (days: number) =>
      plural("pl", days, { one: `Wygasa za ${days} dzień`, few: `Wygasa za ${days} dni`, many: `Wygasa za ${days} dni`, other: `Wygasa za ${days} dnia` }),
    ready: "Gotowy",
    rejected: "Plik odrzucony: nieprawidłowy plik PDF, JPG lub PNG albo nie przeszedł skanowania antywirusowego",
    checking: "Sprawdzanie pliku",
    notFinished: "Przesyłanie niezakończone",
    shareUnknown:
      "Nie udało się sprawdzić, czy ten dokument jest udostępniony. Jeśli tak, jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych razem z nim.",
    sharedWith: (count: number) =>
      plural("pl", count, {
        one: `Ten dokument jest udostępniony w ${count} aplikacji. Jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych w tej aplikacji.`,
        other: `Ten dokument jest udostępniony w ${count} aplikacjach. Jego usunięcie zakończy dostęp pracodawców do wszystkich dokumentów udostępnionych w tych aplikacjach.`,
      }),
  },
  cs: {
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
  },
  de: {
    types: { cv: "Lebenslauf", certificate: "Zertifikat" },
    expired: "Abgelaufen",
    expiresToday: "Läuft heute ab",
    expiresInDays: (days: number) => plural("de", days, { one: `Läuft in ${days} Tag ab`, other: `Läuft in ${days} Tagen ab` }),
    ready: "Bereit",
    rejected: "Datei abgelehnt: keine gültige PDF-, JPG- oder PNG-Datei, oder sie hat die Virenprüfung nicht bestanden",
    checking: "Datei wird geprüft",
    notFinished: "Hochladen nicht abgeschlossen",
    shareUnknown:
      "Wir konnten nicht prüfen, ob dieses Dokument geteilt ist. Falls ja, endet mit dem Löschen der Zugriff der Arbeitgeber auf alle damit geteilten Dokumente.",
    sharedWith: (count: number) =>
      plural("de", count, {
        one: `Dieses Dokument ist mit ${count} Bewerbung geteilt. Mit dem Löschen endet der Zugriff der Arbeitgeber auf alle darin geteilten Dokumente.`,
        other: `Dieses Dokument ist mit ${count} Bewerbungen geteilt. Mit dem Löschen endet der Zugriff der Arbeitgeber auf alle darin geteilten Dokumente.`,
      }),
  },
});
