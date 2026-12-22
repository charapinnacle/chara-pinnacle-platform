import { BRAND_NAME } from "@/lib/brand";
import { plural, type Translation } from "@/lib/i18n/messages";
import type { en } from "./partner";

const B = BRAND_NAME;

const plDays = (days: number) =>
  plural("pl", days, { one: "jeden dzień roboczy", few: `${days} dni robocze`, many: `${days} dni roboczych`, other: `${days} dnia roboczego` });

export default {
  nextWhereYouServe: "Dalej: gdzie działasz",
  nextWhatYouOffer: "Dalej: co oferujesz",
  notOpen: (name: string) =>
    `Ten krok nie jest jeszcze dostępny. Firma ${name} została zapisana, ale nie pojawi się na liście, dopóki nie dokończysz konfiguracji, a nasz zespół jej nie sprawdzi. Wróć na tę stronę, aby kontynuować.`,
  ownerChoosesOffer: (name: string) => `Właściciel lub administrator firmy ${name} wybiera, co oferujesz. Wróć na tę stronę, gdy to zrobi.`,
  ownerChoosesCountries: (name: string) =>
    `Właściciel lub administrator firmy ${name} wybiera kraje, w których działasz. Wróć na tę stronę, gdy to zrobi.`,
  companyDetails: {
    title: "Dane firmy",
    description: "Te dane nasz zespół sprawdza w trakcie oceny firmy.",
    identifierHeading: "Identyfikator firmy",
    identifierKinds: { registration_number: "Numer rejestrowy firmy", vat_number: "Numer VAT", other: "Inny identyfikator podmiotu prawnego" },
    identifier: "Identyfikator",
    noIdentifier: "Nie zapisano jeszcze numeru rejestrowego firmy ani numeru VAT.",
    locked: "Nie można go zmienić, gdy dla firmy rozpoczęto już płatność.",
    ownerCorrects: "Możesz go poprawić tutaj.",
    otherCorrects: "Właściciel poprawia go na tej stronie.",
    backToReady: "Wróć do kroku „Gotowe”",
  },
  whereYouServe: {
    title: "Gdzie działasz",
    description: "Pracodawcy i zlecenia rekrutacyjne docierają do ciebie przez te kraje, a nie przez twój adres. Wybierz je z listy.",
  },
  whatYouOffer: {
    title: "Co oferujesz",
    description: "Pracodawcy, zlecenia rekrutacyjne i katalogi znajdują cię po zawodach, w których rekrutujesz lub dostarczasz pracowników. Wybierz je z listy.",
  },
  commitments: {
    title: "Zobowiązania",
    accepted: (name: string) =>
      `Firma ${name} zaakceptowała zobowiązanie „płaci pracodawca”. Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}.`,
    outdated: (name: string) =>
      `Zobowiązanie „płaci pracodawca” zmieniło się od czasu, gdy firma ${name} je zaakceptowała. Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}, dlatego każda agencja rekrutacyjna i agencja pracy tymczasowej akceptuje aktualną wersję.`,
    open: `Pracownicy nigdy nie płacą opłat za znalezienie pracy przez ${B}. Każda agencja rekrutacyjna i agencja pracy tymczasowej zobowiązuje się do tego, zanim pojawi się na liście.`,
    draft: "Wersja robocza - jeszcze niezatwierdzona przez prawnika. Poniższe zobowiązanie jest wersją roboczą; akceptujesz wyświetloną wersję.",
    continue: "Dalej",
    onlyOwner: (name: string) =>
      `Tylko właściciel firmy ${name} może zaakceptować zobowiązanie. Poproś go, aby się zalogował i je zaakceptował, a potem wróć na tę stronę.`,
  },
  security: {
    owner: (name: string) =>
      `Jako właściciel firmy ${name} będziesz zarządzać jej zespołem, rozliczeniami, zleceniami rekrutacyjnymi i kandydatami, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
    admin: (name: string) =>
      `Jako administrator firmy ${name} będziesz zarządzać jej zespołem, rozliczeniami, zleceniami rekrutacyjnymi i kandydatami, dlatego ${B} prosi o kod z aplikacji uwierzytelniającej, zanim je otworzysz. Zajmuje to około minuty.`,
  },
  codeForWorkforce: "Podaj kod weryfikacji dwuetapowej, aby dodać dostępnych pracowników",
  codeForLicences: "Podaj kod weryfikacji dwuetapowej, aby dodać licencje",
  reopen: {
    company: "Zmień dane firmy",
    where_you_serve: "Zmień, gdzie działasz",
    commitments: "Przejrzyj zobowiązanie",
    licences: "Zaktualizuj licencje",
  },
  ready: {
    title: "Wyślij firmę do sprawdzenia",
    againTitle: "Wyślij firmę ponownie",
    description: (name: string, days: number) =>
      `Nasz zespół sprawdza firmę ${name}, zanim pojawi się w katalogach partnerów. Sprawdzenie trwa zwykle ${plDays(days)}.`,
    infoRequested: {
      company: "Nasz zespół poprosił o więcej informacji o danych firmy. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
      where_you_serve:
        "Nasz zespół poprosił o więcej informacji o tym, gdzie działasz i co oferujesz. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
      commitments:
        "Nasz zespół poprosił o więcej informacji o zobowiązaniu „płaci pracodawca”. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
      licences: "Nasz zespół poprosił o więcej informacji o twoich licencjach. Sprawdź i zaktualizuj ten krok, a potem wyślij firmę ponownie.",
      none: "Nasz zespół poprosił o więcej informacji o twojej firmie. Sprawdź i zaktualizuj swoje dane, a potem wyślij firmę ponownie.",
    },
    messageFromTeam: "Wiadomość od naszego zespołu",
    availabilityHeading: "Dostępni pracownicy",
    availabilityText:
      "Pracownicy, których możesz teraz zapewnić, według zawodu i kraju pochodzenia, na przykład 40 spawaczy z Filipin. Pracodawcy znajdują cię właśnie po nich. Możesz ich w każdej chwili zmienić w profilu kadrowym.",
    availabilityTextStaffing:
      "Pracownicy, których możesz teraz zapewnić, według zawodu i kraju pochodzenia, na przykład 40 spawaczy z Filipin. Pracodawcy znajdują cię właśnie po nich. Możesz ich w każdej chwili zmienić w profilu kadrowym. Przed wysłaniem dodaj co najmniej jedną grupę.",
    agencyLicenceHeading: "Licencja agencji",
    recruitmentLicenceHeading: "Licencja rekrutacyjna",
    agencyLicenceText:
      "Agencja pracy tymczasowej potrzebuje przed wysłaniem co najmniej jednej ważnej licencji agencji: zezwolenia na kierowanie pracowników do pracodawców, na przykład niemieckiego zezwolenia na pracę tymczasową. Widzi je tylko nasz zespół.",
    recruitmentLicenceText:
      "Agencja rekrutacyjna potrzebuje przed wysłaniem co najmniej jednej ważnej licencji: licencji na rekrutację i pośrednictwo pracy, na przykład licencji Overseas Employment Promoter w Pakistanie lub licencji DMW na Filipinach. Widzi je tylko nasz zespół.",
    seeLicences: "Zobacz licencje w profilu kadrowym",
    memberSubmits: (name: string) => `Właściciel lub administrator firmy ${name} wysyła firmę do sprawdzenia.`,
  },
  pending: {
    title: "Firma czeka na sprawdzenie",
    description: (name: string, days: number) =>
      `Nasz zespół sprawdza firmę ${name}. Sprawdzenie trwa zwykle ${plDays(days)}. Do tego czasu firma nie jest widoczna dla pracodawców.`,
    descriptionListed: (name: string, days: number) =>
      `Nasz zespół sprawdza firmę ${name}. Sprawdzenie trwa zwykle ${plDays(days)}. Firma pozostaje na liście, gdy nasz zespół sprawdza zmianę.`,
    nextHeading: "Co możesz teraz zrobić",
    tiles: {
      profile: { title: "Uzupełnij profil kadrowy", text: "Sprawdź kraje i zawody, po których znajdą cię pracodawcy." },
      plan: { title: "Wybierz plan", text: "Porównaj plany dla swojej firmy." },
      invite: { title: "Zaproś swój zespół", text: "Wspólnie aktualizujcie profil i oferty." },
      dashboard: { title: "Przejdź do pulpitu", text: "Zobacz, na jakim etapie jest sprawdzenie." },
    },
  },
} satisfies Translation<typeof en>;
