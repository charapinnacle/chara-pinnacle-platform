import { defineMessages } from "@/lib/i18n/messages";

// What the availability Server Actions answer when they refuse a change or a search of the available workforce.
export const workforceAvailabilityRefusalMessages = defineMessages({
  en: {
    skillsNotSaved: "The listing is saved, but its skills were not. Edit the listing to add them again.",
    releaseOff: "Availability cannot be changed at the moment.",
    suspended: "This organisation is suspended, so its availability cannot be changed.",
    gone: "This listing no longer exists.",
    alreadyListed: "You already list this occupation from this country.",
    dateOutOfRange: "Choose a date within the allowed range.",
    searchUnavailable: "The available workforce cannot be searched at the moment.",
  },
  lt: {
    skillsNotSaved: "Skelbimas išsaugotas, bet jo įgūdžiai – ne. Redaguokite skelbimą ir pridėkite juos dar kartą.",
    releaseOff: "Šiuo metu prieinamumo keisti negalima.",
    suspended: "Ši organizacija sustabdyta, todėl jos prieinamumo keisti negalima.",
    gone: "Šio skelbimo nebėra.",
    alreadyListed: "Šią profesiją iš šios šalies jau esate nurodę.",
    dateOutOfRange: "Pasirinkite datą leistinose ribose.",
    searchUnavailable: "Šiuo metu prieinamos darbo jėgos ieškoti negalima.",
  },
  ar: {
    skillsNotSaved: "تم حفظ الإعلان، لكن لم تُحفظ مهاراته. عدّل الإعلان لإضافتها مرة أخرى.",
    releaseOff: "لا يمكن تغيير التوفر في الوقت الحالي.",
    suspended: "هذه المؤسسة معلّقة، لذا لا يمكن تغيير توفرها.",
    gone: "لم يعد هذا الإعلان موجودًا.",
    alreadyListed: "لقد أدرجت هذه المهنة من هذا البلد بالفعل.",
    dateOutOfRange: "اختر تاريخًا ضمن النطاق المسموح به.",
    searchUnavailable: "لا يمكن البحث في القوى العاملة المتاحة في الوقت الحالي.",
  },
  pl: {
    skillsNotSaved: "Wpis został zapisany, ale jego umiejętności nie. Edytuj wpis, aby dodać je ponownie.",
    releaseOff: "Obecnie nie można zmienić dostępności.",
    suspended: "Ta organizacja jest zawieszona, więc nie można zmienić jej dostępności.",
    gone: "Ten wpis już nie istnieje.",
    alreadyListed: "Ten zawód z tego kraju jest już na twojej liście.",
    dateOutOfRange: "Wybierz datę z dozwolonego zakresu.",
    searchUnavailable: "Obecnie nie można przeszukiwać dostępnych pracowników.",
  },
  cs: {
    skillsNotSaved: "Záznam je uložen, ale jeho dovednosti ne. Upravte záznam a přidejte je znovu.",
    releaseOff: "Dostupnost teď nelze změnit.",
    suspended: "Tato organizace je pozastavena, proto nelze měnit její dostupnost.",
    gone: "Tento záznam už neexistuje.",
    alreadyListed: "Toto povolání z této země už máte uvedené.",
    dateOutOfRange: "Vyberte datum v povoleném rozsahu.",
    searchUnavailable: "Dostupnou pracovní sílu teď nelze vyhledávat.",
  },
  de: {
    skillsNotSaved: "Der Eintrag ist gespeichert, seine Qualifikationen jedoch nicht. Bearbeiten Sie den Eintrag, um sie erneut hinzuzufügen.",
    releaseOff: "Die Verfügbarkeit kann derzeit nicht geändert werden.",
    suspended: "Diese Organisation ist gesperrt, daher kann ihre Verfügbarkeit nicht geändert werden.",
    gone: "Diesen Eintrag gibt es nicht mehr.",
    alreadyListed: "Sie haben diesen Beruf aus diesem Land bereits eingetragen.",
    dateOutOfRange: "Wählen Sie ein Datum im zulässigen Bereich.",
    searchUnavailable: "Die verfügbaren Arbeitskräfte können derzeit nicht durchsucht werden.",
  },
});
