import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./suspensions";

export default {
  title: "Sustabdymai ir atkūrimai",
  intro:
    "Naudotojas ar organizacija sustabdomi arba atkuriami jų puslapyje, kurį atidarote iš paieškos. Čia pateikiamas įrašų sąrašas, naujausi pirmi.",
  buttons: {
    user: { suspend: "Sustabdyti naudotoją", reinstate: "Atkurti naudotoją" },
    organization: { suspend: "Sustabdyti organizaciją", reinstate: "Atkurti organizaciją" },
  },
  done: {
    user: { suspended: "Paskyra sustabdyta", reinstated: "Paskyra atkurta" },
    organization: { suspended: "Organizacija sustabdyta", reinstated: "Organizacija atkurta" },
  },
  notSaved: "Pakeitimas neišsaugotas",
  statement: "Motyvų pareiškimas",
  suspendHint: "Privaloma, nuo 10 iki 2000 simbolių. Asmeniui priežastys pranešamos el. paštu.",
  reinstateHint: "Privaloma, nuo 10 iki 2000 simbolių. Priežastys išsiunčiamos el. paštu.",
  empty: "Sustabdymų ar atkūrimų dar nėra",
  caption: "Sustabdymai ir atkūrimai, naujausi pirmi",
  columns: ["Laikas", "Veiksmas", "Objektas", "Priežastys"],
  actions: {
    account_suspended: "Paskyra sustabdyta",
    account_reinstated: "Paskyra atkurta",
    organization_suspended: "Organizacija sustabdyta",
    organization_reinstated: "Organizacija atkurta",
  },
  older: "Rodyti senesnius įrašus",
  already: {
    user: { suspended: "Ši paskyra jau sustabdyta", active: "Ši paskyra jau aktyvi" },
    organization: { suspended: "Ši organizacija jau sustabdyta", active: "Ši organizacija jau aktyvi" },
  },
  reasonLength: "Nurodykite priežastį nuo 10 iki 2000 simbolių.",
  staffAccount: "Ši paskyra turi platformos vaidmenį. Pirmiausia platformos administratorius turi atšaukti vaidmenį.",
} satisfies Translation<typeof en>;
