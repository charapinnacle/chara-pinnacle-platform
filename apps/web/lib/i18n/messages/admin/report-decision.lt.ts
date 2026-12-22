import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./report-decision";

export default {
  words: {
    in_review: { open: "Pažymėti kaip nagrinėjamą", title: "Pradėti nagrinėti pranešimą", confirm: "Pažymėti kaip nagrinėjamą", done: "Pranešimas nagrinėjamas" },
    actioned: {
      open: "Pažymėti, kad imtasi veiksmų",
      title: "Pažymėti, kad dėl pranešimo imtasi veiksmų",
      confirm: "Pažymėti, kad imtasi veiksmų",
      done: "Pažymėta, kad dėl pranešimo imtasi veiksmų",
    },
    dismissed: { open: "Atmesti", title: "Atmesti pranešimą", confirm: "Atmesti pranešimą", done: "Pranešimas atmestas" },
    hide: { open: "Paslėpti", title: "Paslėpti", confirm: "Paslėpti", done: "Paslėpta. Dėl pranešimo imtasi veiksmų" },
    hide_in_effect: {
      open: "Paslėpti (jau paslėpta)",
      title: "Uždaryti pranešimą: jau paslėpta",
      confirm: "Uždaryti, pažymint, kad imtasi veiksmų",
      done: "Dėl pranešimo imtasi veiksmų. Elementas jau buvo paslėptas",
    },
    suspend_organization: {
      open: "Sustabdyti organizaciją",
      title: "Sustabdyti organizaciją",
      confirm: "Sustabdyti organizaciją",
      done: "Organizacija sustabdyta. Dėl pranešimo imtasi veiksmų",
    },
    suspend_in_effect: {
      open: "Sustabdyti organizaciją (jau sustabdyta)",
      title: "Uždaryti pranešimą: jau sustabdyta",
      confirm: "Uždaryti, pažymint, kad imtasi veiksmų",
      done: "Dėl pranešimo imtasi veiksmų. Organizacija jau buvo sustabdyta",
    },
    dismiss: { open: "Atmesti", title: "Atmesti pranešimą", confirm: "Atmesti pranešimą", done: "Pranešimas atmestas" },
  },
  inReviewAudience: "Šis tekstas saugomas audito įraše; pranešėjas jo neskaito.",
  affectedAudience: "Šis tekstas išsiunčiamas organizacijos savininkui ir administratoriams kartu su informacija, kaip pateikti apskundimą.",
  reporterReads: (reference: string) => `Pranešėjas jį perskaitys kartu su rezultatu skiltyje „Mano pranešimai“ (${reference}).`,
  reporterVisitor: "Pranešėjas neturi paskyros, todėl tekstas saugomas įraše.",
  reasonHint: (counter: string) => `Privaloma, nuo 10 iki 2000 simbolių. ${counter}.`,
  reason: "Priežastis",
  statementOfReasons: "Motyvai",
  note: "Pastaba",
  organisation: "Organizacija",
  failure: "Sprendimas neišsaugotas",
  reported: {
    message: {
      intro:
        "Žinutę ir dešimt aplink ją esančių žinučių gali perskaityti tik šį pranešimą nagrinėti pradėjęs pasitikėjimo ir saugumo administratorius. Kiekvienas atidarymas užfiksuojamas.",
      button: "Rodyti žinutę, apie kurią pranešta",
      heading: "Žinutė, apie kurią pranešta, pokalbyje",
      marker: "Žinutė, apie kurią pranešta",
    },
    contact_request: {
      intro:
        "Kontakto užklausą gali perskaityti tik šį pranešimą nagrinėti pradėjęs pasitikėjimo ir saugumo administratorius. Kiekvienas atidarymas užfiksuojamas.",
      button: "Rodyti kontakto užklausą, apie kurią pranešta",
      heading: "Kontakto užklausa, apie kurią pranešta",
      marker: "Kontakto užklausa, apie kurią pranešta",
    },
  },
  openFailure: "Nepavyko atidaryti",
  candidate: "Kandidatas",
  formerMember: (organization: string) => `Buvęs narys, ${organization}`,
  member: (name: string, organization: string) => `${name}, ${organization}`,
  memberOf: (organization: string) => `Organizacijos narys: ${organization}`,
  fileFailure: "Nepavyko atidaryti failo",
  fileOpening: "Failas atidaromas",
  open: "Atidaryti",
} satisfies Translation<typeof en>;
