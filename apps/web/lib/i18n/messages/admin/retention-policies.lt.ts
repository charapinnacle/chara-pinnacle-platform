import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./retention-policies";

export default {
  document_access_log: {
    label: "Dokumentų peržiūrų žurnalas",
    description: "Dienos, kurias saugomas įrašas apie tai, kas atidarė kandidato dokumentą.",
  },
  notifications: {
    label: "Pranešimai",
    description: "Dienos, kurias pranešimas ir jo el. laiško įrašas saugomi nuo sukūrimo.",
  },
  billing_provider_events: {
    label: "Mokėjimų paslaugų teikėjo įvykiai",
    description: "Dienos, kurias saugomi iš mokėjimų paslaugų teikėjo gauti pranešimai.",
  },
  security_events: {
    label: "Saugumo įvykiai",
    description: "Dienos, kurias saugomas saugumo įvykis, pavyzdžiui, atmesta užklausa.",
  },
  audit_log: {
    label: "Audito žurnalas",
    description: "Dienos, kurias saugomas audito įrašas: šešeri metai privalomo saugojimo, keičiama tik peržiūrėta migracija.",
  },
  organization_invitations: {
    label: "Įmonės kvietimai",
    description: "Dienos, kurias kvietimas saugomas po to, kai jis priimtas arba baigė galioti.",
  },
  deleted_worker_documents: {
    label: "Ištrinti kandidatų dokumentai",
    description: "Dienos, kurias saugomas kandidato ištrinto dokumento įrašas, kai failo jau nebėra.",
  },
  login_failures: {
    label: "Nesėkmingų prisijungimų skaitikliai",
    description: "Dienos, kurias nesėkmingų prisijungimų skaitiklis saugomas po paskutinės nesėkmės.",
  },
  cron_job_run_details: {
    label: "Planuoklio istorija",
    description: "Dienos, kurias saugoma suplanuotų užduočių istorija.",
  },
  account_ops_archive: {
    label: "Nepavykusios paskyrų užduotys",
    description: "Dienos, kurias nepavykusi paskyros užduotis saugoma peržiūrai.",
  },
  closed_reports: {
    label: "Uždaryti pranešimai",
    description: "Dienos, kurias pranešimas saugomas po to, kai pagal jį imtasi veiksmų arba jis atmestas.",
  },
  inactive_worker_data: {
    label: "Neaktyvios kandidatų paskyros",
    description: "Neaktyvumo dienos, po kurių kandidato paskyra pateikiama ištrinti: keičiama tik peržiūrėta migracija.",
  },
  saved_jobs: {
    label: "Išsaugoti darbo skelbimai",
    description: "Dienos, kurias išsaugotas darbo skelbimas saugomas po to, kai skelbimas uždarytas, užpildytas arba ištrintas.",
  },
  conversations: {
    label: "Pokalbiai",
    description: "Dienos, kurias pokalbis su žinutėmis saugomas po paskutinės žinutės (24 mėnesiai, sprendimas 5.4). Pokalbis su žinute, dėl kurios yra atviras pranešimas, laukia pranešimo išnagrinėjimo.",
  },
  partner_responses: {
    label: "Partnerių atsakymai",
    description: "Dienos, kurias partnerio atsakymas su versijomis ir papildomais dokumentais saugomas po to, kai jo poreikis uždarytas arba įvykdytas.",
  },
  candidate_submissions: {
    label: "Kandidatų pateikimai",
    description: "Dienos, kurias kandidato pateikimas su CHARA Passport bendrinimu ir istorija saugomas po to, kai jo poreikis uždarytas arba įvykdytas, arba po to, kai jis atšauktas, atmestas ar baigė galioti.",
  },
  closed_requirements: {
    label: "Uždaryti poreikiai",
    description: "Dienos, kurias darbo jėgos poreikis su kvietimais, atsakymais ir pateikimais saugomas po to, kai jis uždarytas arba įvykdytas.",
  },
  contact_requests: {
    label: "Kontakto užklausos",
    description: "Dienos, kurias kontakto užklausa saugoma po to, kai ji priimta, atšaukta ar baigė galioti, arba nuo išsiuntimo, kol ji laukia. Priimta užklausa saugoma tol, kol saugomas jos pokalbis. Niekada ne trumpiau nei dienos, per kurias įmonė negali kreiptis dar kartą.",
  },
  licence_evidence: {
    label: "Pakeisti licencijos įrodymai",
    description: "Dienos, kurias licencijos įrodymo failas saugomas po to, kai jis pakeistas arba jo įrašas pašalintas.",
  },
  partner_document_access_log: {
    label: "Licencijos įrodymų peržiūrų žurnalas",
    description: "Dienos, kurias saugomas įrašas apie tai, kas atidarė partnerio licencijos įrodymus.",
  },
  profile_view_events: {
    label: "Profilio peržiūrų įvykiai",
    description: "Dienos, kurias saugomas įrašas, kad įmonė peržiūrėjo partnerio profilį. Rodomi tik iš jo sudaryti dienos skaičiai.",
  },
  org_analytics: {
    label: "Įmonių analitika",
    description: "Dienos, kurias saugomi įmonių analitikos dienos skaičiai, pavyzdžiui, profilio peržiūros.",
  },
  partner_searches: {
    label: "Partnerių paieškos statistika",
    description: "Dienos, kurias saugomas partnerių paieškos įrašas (naudoti filtrai, paskirties šalis, rezultatų skaičius; jokių asmens duomenų).",
  },
  closed_appeals: {
    label: "Išnagrinėti apskundimai",
    description: "Dienos, kurias išnagrinėtas moderavimo sprendimo apskundimas (pagrindai, rezultatas ir priežastys) saugomas po sprendimo.",
  },
  data_exports: {
    label: "Duomenų eksportai",
    description: "Dienos, kurias naudotojo duomenų kopiją galima atsisiųsti po to, kai ji paruošta; tada failas ir užklausa ištrinami.",
  },
  job_order_metrics: {
    label: "Darbo užsakymų statistika",
    description: "Dienos, kurias saugomas savaitinis įrašas apie partnerius, naudojančius darbo užsakymus, ir atmestus atsakymus (skaičiai pagal įmonę; jokių asmens duomenų).",
  },
  worker_search_log: {
    label: "„Rasti darbuotojų“ paieškų žurnalas",
    description: "Dienos, kurias saugomas „Rasti darbuotojų“ paieškos įrašas (organizacija, naudotojas, naudotų filtrų pavadinimai ir rezultatų skaičius; jokių darbuotojų duomenų).",
  },
  contact_request_declines: {
    label: "Atmestos kontakto užklausos",
    description: "Dienos, kurias atmesta kontakto užklausa saugoma po darbuotojo atsakymo. Niekada ne trumpiau nei dienos, per kurias įmonė negali kreiptis dar kartą.",
  },
  saved_worker_cards: {
    label: "Išsaugotos „Rasti darbuotojų“ kortelės",
    description: "Dienos, kurias organizacijos išsaugota kortelė saugoma, kai darbuotojas jos nebe rodo „Rasti darbuotojų“, skaičiuojant nuo išsaugojimo arba nuo kortelės paslėpimo, priklausomai nuo to, kas vėliau.",
  },
  match_runs: {
    label: "CHARA Match paleidimai",
    description: "Dienos, kurias saugomas darbdavio CHARA Match paleidimas (kas buvo ieškota, santrauka ir atitikmenys su priežastimis).",
  },
} satisfies Translation<typeof en>;
