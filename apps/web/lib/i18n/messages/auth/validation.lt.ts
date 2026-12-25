import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./validation";

export default {
  chooseKind: "Pasirinkite: darbuotojas ar darbdavys.",
  chooseAccountType: "Pasirinkite paskyros tipą.",
  enterPassword: "Įveskite slaptažodį.",
  passwordTooShort: (min: number) => `Slaptažodis turi būti bent ${min} simbolių.`,
  passwordTooLong: "Slaptažodis per ilgas: naudokite ne daugiau kaip 72 simbolius.",
  enterYourPassword: "Įveskite savo slaptažodį.",
  invalidCredentials: "Neteisingas el. pašto adresas arba slaptažodis.",
  unconfirmed: "Prieš prisijungdami patvirtinkite el. pašto adresą.",
  enterCode: "Įveskite 6 skaitmenų kodą iš autentifikavimo programėlės.",
  wrongCode: "Kodas neteisingas arba nebegalioja. Bandykite dar kartą.",
  wrongResetCode: "Kodas neteisingas arba nebegalioja.",
  tooManyFactors: "Galite užregistruoti ne daugiau kaip du autentifikavimo įrenginius.",
  aal2Required: "Pirmiausia įveskite kodą iš autentifikavimo programėlės, tada keiskite įrenginius.",
  nameTaken: "Šį pavadinimą jau naudojate kitam įrenginiui.",
  enterDeviceName: "Įveskite šio įrenginio pavadinimą.",
  deviceNameTooLong: "Pavadinimas turi būti ne ilgesnis nei 32 simboliai.",
  firstFactorName: "Autentifikatorius",
  backupFactorName: "Atsarginis",
  enrolmentGone: "Ši sąranka nebegalioja. Įkelkite puslapį iš naujo ir pradėkite iš pradžių.",
  breachedPassword: "Šis slaptažodis buvo nutekintas per duomenų pažeidimą. Pasirinkite kitą.",
  weakPassword: "Pasirinkite stipresnį slaptažodį.",
  samePassword: "Pasirinkite kitokį slaptažodį nei dabartinis.",
  otherSessionsKept:
    "Slaptažodis pakeistas, bet nepavyko atjungti kitų jūsų įrenginių. Paprašykite naujos atkūrimo nuorodos ir pakeiskite slaptažodį dar kartą, kad juos atjungtumėte.",
  emailNotSent: "Nepavyko išsiųsti patvirtinimo laiško. Paskyra nesukurta. Bandykite dar kartą po kelių minučių.",
} satisfies Translation<typeof en>;
