import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./requirement-refusals";

export default {
  requirement: {
    releaseOff: "Darbo jėgos poreikių šiuo metu keisti negalima.",
    suspended: "Ši organizacija sustabdyta, todėl jos darbo jėgos poreikių keisti negalima.",
    notAllowed: "Jums neleidžiama kurti ar redaguoti šios įmonės darbo jėgos poreikių.",
    notFound: "Šio darbo jėgos poreikio rasti nepavyko.",
    final: "Šis darbo jėgos poreikis uždarytas arba patenkintas, todėl jo nebegalima keisti.",
    stale: "Šį poreikį pakeitė kažkas kitas, įkelkite puslapį iš naujo.",
    tooManyChanges: "Šiandien atlikta per daug pakeitimų. Bandykite dar kartą rytoj.",
    hidden:
      "Šį darbo jėgos poreikį paslėpė moderatoriai, todėl jo keisti negalima. Priežastys ir apskundimo būdas nurodyti poreikio puslapyje.",
  },
  fields: {
    checkValue: "Patikrinkite šią reikšmę.",
    startDateRange: "Pasirinkite pradžios datą nuo šiandien iki 3 metų į priekį.",
    occupationsRange: "Pridėkite nuo 1 iki 10 skirtingų profesijų, kiekvienai nurodydami sveikąjį darbuotojų skaičių.",
    quantitiesTotal: "Kiekių suma turi sutapti su darbuotojų skaičiumi.",
    destinationsRange: "Pridėkite iki 9 papildomų paskirties šalių iš sąrašo.",
    salaryOrder: "Minimalus atlyginimas negali būti didesnis už maksimalų.",
    salaryTerms: "Įvesdami atlyginimą pasirinkite valiutą ir mokėjimo laikotarpį.",
    selectCountry: "Pasirinkite šalį iš sąrašo.",
    selectIndustry: "Pasirinkite sektorių iš sąrašo.",
    selectCurrency: "Pasirinkite valiutą iš sąrašo.",
    selectEachOccupation: "Kiekvieną profesiją pasirinkite iš sąrašo.",
    wholeNumberEach: "Kiekvienai profesijai įveskite sveikąjį darbuotojų skaičių.",
    selectEachDestination: "Kiekvieną paskirties šalį pasirinkite iš sąrašo.",
  },
  lifecycle: {
    notPossible: "Esant dabartinei poreikio būsenai, šis pakeitimas negalimas. Įkelkite puslapį iš naujo.",
    closesOnPassed: "Uždarymo data praėjo. Prieš vėl atidarydami poreikį, jį pratęskite.",
    extensionLimit: "Šio poreikio nebegalima pratęsti.",
    startDatePassed: "Pradžios data praėjo. Prieš skelbdami poreikį, jį redaguokite ir pasirinkite naują pradžios datą.",
    quantities: "Kiekių suma nebesutampa su darbuotojų skaičiumi. Prieš skelbdami poreikį, jį redaguokite.",
  },
  vacancies: {
    notOpen: "Darbo skelbimus galima kurti tik iš atviro poreikio. Įkelkite puslapį iš naujo.",
  },
} satisfies Translation<typeof en>;
