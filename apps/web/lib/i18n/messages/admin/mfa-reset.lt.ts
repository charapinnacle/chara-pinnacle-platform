import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./mfa-reset";

export default {
  title: "MFA atkūrimas",
  sectionTitle: "Iš naujo nustatyti dviejų veiksmų patvirtinimą",
  sectionDescription:
    "Tik patikrinę asmens tapatybę. Asmens autentifikavimo programa pašalinama, jis atjungiamas visuose įrenginiuose ir informuojamas el. paštu, o kitą kartą prisijungdamas patvirtinimą nustato iš naujo.",
  failure: "Dviejų veiksmų patvirtinimas nebuvo nustatytas iš naujo",
  done: "Nustatymas iš naujo įtrauktas į eilę. Asmuo atjungiamas ir informuojamas el. paštu.",
  userId: "Naudotojo ID",
  identityChecked: "Patikrinau šio asmens tapatybę",
  submit: "Iš naujo nustatyti dviejų veiksmų patvirtinimą",
  ownAccount: "Negalite iš naujo nustatyti savo dviejų veiksmų patvirtinimo.",
  noUser: "Paskyros su šiuo naudotojo ID nėra",
} satisfies Translation<typeof en>;
