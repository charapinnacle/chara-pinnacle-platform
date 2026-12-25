import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./request-workers";

export default {
  title: "Užsakyti darbuotojų",
  lead: "Darbdaviai viena užklausa prašo laikinojo įdarbinimo įmonės darbuotojų: nurodo profesiją, darbuotojų skaičių, vietą ir pradžios datą. Laikinojo įdarbinimo įmonė atsako pokalbyje platformoje.",
  howHeading: "Kaip veikia užklausa",
  steps: [
    "Atidarykite laikinojo įdarbinimo įmonės arba darbuotojus tiekiančios įdarbinimo agentūros profilį.",
    "Pasirinkite „Prašyti darbuotojų“ ir nurodykite profesiją, darbuotojų skaičių, šalį ir miestą bei pradžios datą.",
    "Platforma išsaugo privatų poreikio juodraštį ir pakviečia į jį įmonę. Kai būsite pasirengę, jį užbaigsite ir paskelbsite.",
    "Įmonė atsako pokalbyje, o paskelbus poreikį pateikia savo atsakymą.",
  ],
  who: "Užklausas siunčia mokamą planą turinčio darbdavio savininkai ir administratoriai. Kiekviena užklausa skaičiuojama kaip viena plano žinutė.",
  findStaffing: "Rasti laikinojo įdarbinimo partnerių",
  fairHeading: "Sąžiningas įdarbinimas",
  fair: "Darbuotojai niekada nemoka įdarbinimo mokesčių ar susijusių išlaidų. Platformoje veikiančios laikinojo įdarbinimo įmonės įsipareigojo to laikytis, o užklausose niekada neprašoma nurodyti lyties, amžiaus, pilietybės ar kitų asmeninių savybių.",
} satisfies Translation<typeof en>;
