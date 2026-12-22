import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./organizations";

export default {
  title: "Organizacijos",
  organisation: "Organizacija",
  searchLabel: "Ieškoti organizacijų",
  searchHint: "Rodomojo pavadinimo, juridinio pavadinimo ar adreso pavadinimo dalis arba organizacijos ID.",
  noneFound: "Organizacijų nerasta",
  loadFailed: "Nepavyko įkelti organizacijų",
  resultsCaption: "Organizacijos",
  resultColumns: ["Organizacija", "Juridinis pavadinimas", "Adreso pavadinimas", "Būsena"],
  backToSearch: "Atgal į organizacijų paiešką",
  details: { legalName: "Juridinis pavadinimas", addressName: "Adreso pavadinimas", organisationId: "Organizacijos ID", status: "Būsena" },
  members: "Nariai",
  memberColumns: ["Narys", "Vaidmuo", "Prisijungė"],
  notAccepted: "Dar nepriimta",
  vacancies: "Darbo skelbimai",
  vacanciesNote: "Naujausi 100. Kandidatai čia nerodomi.",
  noVacancies: "Ši organizacija neturi darbo skelbimų.",
  vacancyColumns: ["Darbo skelbimas", "Būsena", "Matomumas"],
  partnerProfile: "Partnerio profilis",
  partnerProfileNote:
    "Paslėpus profilį, jis, jo skelbimai ir katalogo įrašai tampa nevieši. Savininkui ir administratoriams el. paštu išsiunčiamos priežastys.",
  visibility: "Matomumas",
  reinstate: "Atkurti šią organizaciją",
  suspend: "Sustabdyti šią organizaciją",
  reinstateNote:
    "Jos darbo skelbimai ir partnerio profilis vėl tampa matomi, išskyrus tuos, kurie buvo paslėpti atskirai. Savininkui ir administratoriams išsiunčiamas el. laiškas.",
  suspendNote:
    "Jos matomi darbo skelbimai ir partnerio profilis tampa nevieši, nariai atjungiami, o savininkui ir administratoriams el. paštu išsiunčiamos priežastys. Prenumerata nekeičiama.",
} satisfies Translation<typeof en>;
