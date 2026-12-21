import { defineMessages } from "@/lib/i18n/messages";

// The name and the description of each retention period of private.retention_policies, by entity. English pages read the
// row itself; the English here is the text the translations follow. A period a later migration adds without a translation
// here keeps the English label and description of its row.
export const retentionPolicyMessages = defineMessages({
  en: {
    document_access_log: {
      label: "Document access log",
      description: "Days a record of who opened a candidate document is kept.",
    },
    notifications: {
      label: "Notifications",
      description: "Days a notification and its email record are kept after they were created.",
    },
    billing_provider_events: {
      label: "Payment provider events",
      description: "Days the messages received from the payment provider are kept.",
    },
    security_events: {
      label: "Security events",
      description: "Days a security event, such as a refused request, is kept.",
    },
    audit_log: {
      label: "Audit log",
      description: "Days an audit record is kept: six years of legal record keeping, changed by a reviewed migration only.",
    },
    organization_invitations: {
      label: "Company invitations",
      description: "Days an invitation is kept after it was accepted or expired.",
    },
    deleted_worker_documents: {
      label: "Deleted candidate documents",
      description: "Days the record of a document a candidate deleted is kept once its file is gone.",
    },
    login_failures: {
      label: "Failed sign-in counters",
      description: "Days a failed sign-in counter is kept after its last failure.",
    },
    cron_job_run_details: {
      label: "Scheduler history",
      description: "Days the history of the scheduled jobs is kept.",
    },
    account_ops_archive: {
      label: "Failed account jobs",
      description: "Days a failed account job is kept for review.",
    },
    closed_reports: {
      label: "Closed reports",
      description: "Days a report is kept after it was actioned or dismissed.",
    },
    inactive_worker_data: {
      label: "Inactive candidate accounts",
      description: "Days without activity after which a candidate account is put up for deletion: changed by a reviewed migration only.",
    },
    saved_jobs: {
      label: "Saved vacancies",
      description: "Days a saved vacancy is kept after the vacancy was closed, filled or deleted.",
    },
    conversations: {
      label: "Conversations",
      description: "Days a conversation, with its messages, is kept after its last message (24 months, decision 5.4). A conversation with a message under an open report waits for the report.",
    },
    partner_responses: {
      label: "Partner responses",
      description: "Days a partner response, with its versions and supporting documents, is kept after its requirement was closed or filled.",
    },
    candidate_submissions: {
      label: "Candidate submissions",
      description: "Days a candidate submission, with its passport share and history, is kept after its requirement was closed or filled, or after it was withdrawn, declined or expired.",
    },
    closed_requirements: {
      label: "Closed requirements",
      description: "Days a workforce requirement, with its invitations, responses and submissions, is kept after it was closed or filled.",
    },
    contact_requests: {
      label: "Contact requests",
      description: "Days a contact request is kept after it was accepted, withdrawn or expired, or after it was sent while it is pending. An accepted request stays while its conversation does. Never less than the days in which the company may not ask again.",
    },
    licence_evidence: {
      label: "Replaced licence evidence",
      description: "Days a licence evidence file is kept after it was replaced or its entry was removed.",
    },
    partner_document_access_log: {
      label: "Licence evidence access log",
      description: "Days a record of who opened the licence evidence of a partner is kept.",
    },
    profile_view_events: {
      label: "Profile view events",
      description: "Days the record that a company viewed a partner profile is kept. Only the daily counts built from it are shown.",
    },
    org_analytics: {
      label: "Company analytics",
      description: "Days the daily counts of company analytics, such as profile views, are kept.",
    },
    partner_searches: {
      label: "Partner search statistics",
      description: "Days the record of a Find Partners search (filters used, destination, number of results; nothing personal) is kept.",
    },
    closed_appeals: {
      label: "Decided appeals",
      description: "Days a decided appeal against a moderation decision (grounds, outcome and reasons) is kept after its decision.",
    },
    data_exports: {
      label: "Data exports",
      description: "Days a copy of a user's data stays downloadable after it is ready; the file and the request are then deleted.",
    },
    job_order_metrics: {
      label: "Job order statistics",
      description: "Days the weekly record of partners using the job orders and of refused responses (counts per company; nothing personal) is kept.",
    },
    worker_search_log: {
      label: "Find Workers search log",
      description: "Days the record of a Find Workers search (organisation, user, the names of the filters used and the number of results; no worker data) is kept.",
    },
    contact_request_declines: {
      label: "Declined contact requests",
      description: "Days a declined contact request is kept after the worker's answer. Never less than the days in which the company may not ask again.",
    },
    saved_worker_cards: {
      label: "Saved Find Workers cards",
      description: "Days a card an organisation saved is kept once the worker no longer shows it in Find Workers, counted from the saving or from the worker hiding the card, whichever is later.",
    },
    match_runs: {
      label: "CHARA Match runs",
      description: "Days a CHARA Match run of an employer (what was asked, the summary and the matches with their reasons) is kept.",
    },
  },
  lt: {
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
  },
  ar: {
    document_access_log: {
      label: "سجل الوصول إلى المستندات",
      description: "عدد الأيام التي يُحفظ فيها سجل من فتح مستند مرشح.",
    },
    notifications: {
      label: "الإشعارات",
      description: "عدد الأيام التي يُحفظ فيها الإشعار وسجل بريده الإلكتروني بعد إنشائهما.",
    },
    billing_provider_events: {
      label: "أحداث مزود الدفع",
      description: "عدد الأيام التي تُحفظ فيها الرسائل الواردة من مزود الدفع.",
    },
    security_events: {
      label: "الأحداث الأمنية",
      description: "عدد الأيام التي يُحفظ فيها الحدث الأمني، مثل طلب مرفوض.",
    },
    audit_log: {
      label: "سجل التدقيق",
      description: "عدد الأيام التي يُحفظ فيها سجل التدقيق: ست سنوات من الحفظ القانوني، ولا يُغيَّر إلا بترحيل تمت مراجعته.",
    },
    organization_invitations: {
      label: "دعوات الشركات",
      description: "عدد الأيام التي تُحفظ فيها الدعوة بعد قبولها أو انتهاء صلاحيتها.",
    },
    deleted_worker_documents: {
      label: "مستندات المرشحين المحذوفة",
      description: "عدد الأيام التي يُحفظ فيها سجل مستند حذفه مرشح بعد زوال ملفه.",
    },
    login_failures: {
      label: "عدادات تسجيل الدخول الفاشل",
      description: "عدد الأيام التي يُحفظ فيها عداد تسجيل الدخول الفاشل بعد آخر محاولة فاشلة.",
    },
    cron_job_run_details: {
      label: "سجل المجدول",
      description: "عدد الأيام التي يُحفظ فيها سجل المهام المجدولة.",
    },
    account_ops_archive: {
      label: "مهام الحسابات الفاشلة",
      description: "عدد الأيام التي تُحفظ فيها مهمة حساب فاشلة للمراجعة.",
    },
    closed_reports: {
      label: "البلاغات المغلقة",
      description: "عدد الأيام التي يُحفظ فيها البلاغ بعد اتخاذ إجراء بشأنه أو رفضه.",
    },
    inactive_worker_data: {
      label: "حسابات المرشحين غير النشطة",
      description: "عدد أيام عدم النشاط التي يُعرض بعدها حساب المرشح للحذف: لا يُغيَّر إلا بترحيل تمت مراجعته.",
    },
    saved_jobs: {
      label: "الوظائف المحفوظة",
      description: "عدد الأيام التي تُحفظ فيها الوظيفة المحفوظة بعد إغلاق الوظيفة أو شغلها أو حذفها.",
    },
    conversations: {
      label: "المحادثات",
      description: "عدد الأيام التي تُحفظ فيها المحادثة مع رسائلها بعد آخر رسالة (24 شهرًا، القرار 5.4). تنتظر المحادثة التي تحتوي على رسالة عليها بلاغ مفتوح حتى يُبت في البلاغ.",
    },
    partner_responses: {
      label: "عروض الشركاء",
      description: "عدد الأيام التي يُحفظ فيها عرض الشريك مع نسخه ومستنداته الداعمة بعد إغلاق طلب الاحتياج أو استيفائه.",
    },
    candidate_submissions: {
      label: "ترشيحات المرشحين",
      description: "عدد الأيام التي يُحفظ فيها الترشيح مع مشاركة CHARA Passport وسجله بعد إغلاق طلب الاحتياج أو استيفائه، أو بعد سحبه أو رفضه أو انتهاء صلاحيته.",
    },
    closed_requirements: {
      label: "طلبات الاحتياج المغلقة",
      description: "عدد الأيام التي يُحفظ فيها طلب الاحتياج مع دعواته وعروضه وترشيحاته بعد إغلاقه أو استيفائه.",
    },
    contact_requests: {
      label: "طلبات التواصل",
      description: "عدد الأيام التي يُحفظ فيها طلب التواصل بعد قبوله أو سحبه أو انتهاء صلاحيته، أو بعد إرساله ما دام معلقًا. يبقى الطلب المقبول ما دامت محادثته باقية. لا تقل أبدًا عن الأيام التي لا يجوز فيها للشركة الطلب مرة أخرى.",
    },
    licence_evidence: {
      label: "إثباتات الترخيص المستبدلة",
      description: "عدد الأيام التي يُحفظ فيها ملف إثبات الترخيص بعد استبداله أو إزالة إدخاله.",
    },
    partner_document_access_log: {
      label: "سجل الوصول إلى إثباتات الترخيص",
      description: "عدد الأيام التي يُحفظ فيها سجل من فتح إثباتات ترخيص شريك.",
    },
    profile_view_events: {
      label: "أحداث مشاهدة الملفات",
      description: "عدد الأيام التي يُحفظ فيها سجل مشاهدة شركة لملف شريك. لا تُعرض إلا الأعداد اليومية المستخلصة منه.",
    },
    org_analytics: {
      label: "تحليلات الشركات",
      description: "عدد الأيام التي تُحفظ فيها الأعداد اليومية لتحليلات الشركات، مثل مشاهدات الملف.",
    },
    partner_searches: {
      label: "إحصاءات البحث عن الشركاء",
      description: "عدد الأيام التي يُحفظ فيها سجل البحث عن الشركاء (الفلاتر المستخدمة والوجهة وعدد النتائج؛ دون بيانات شخصية).",
    },
    closed_appeals: {
      label: "التظلمات المبتوت فيها",
      description: "عدد الأيام التي يُحفظ فيها التظلم المبتوت فيه من قرار إشراف (الأسباب والنتيجة والتعليل) بعد صدور قراره.",
    },
    data_exports: {
      label: "عمليات تصدير البيانات",
      description: "عدد الأيام التي تبقى فيها نسخة بيانات المستخدم قابلة للتنزيل بعد جاهزيتها؛ ثم يُحذف الملف والطلب.",
    },
    job_order_metrics: {
      label: "إحصاءات طلبات العمالة",
      description: "عدد الأيام التي يُحفظ فيها السجل الأسبوعي للشركاء الذين يستخدمون طلبات العمالة وللعروض المرفوضة (أعداد لكل شركة؛ دون بيانات شخصية).",
    },
    worker_search_log: {
      label: "سجل البحث عن العمال",
      description: "عدد الأيام التي يُحفظ فيها سجل البحث عن العمال (المؤسسة والمستخدم وأسماء الفلاتر المستخدمة وعدد النتائج؛ دون بيانات العمال).",
    },
    contact_request_declines: {
      label: "طلبات التواصل المرفوضة",
      description: "عدد الأيام التي يُحفظ فيها طلب التواصل المرفوض بعد رد العامل. لا تقل أبدًا عن الأيام التي لا يجوز فيها للشركة الطلب مرة أخرى.",
    },
    saved_worker_cards: {
      label: "بطاقات البحث عن العمال المحفوظة",
      description: "عدد الأيام التي تُحفظ فيها بطاقة حفظتها مؤسسة بعد أن يتوقف العامل عن إظهارها في البحث عن العمال، محسوبة من الحفظ أو من إخفاء العامل للبطاقة، أيهما أحدث.",
    },
    match_runs: {
      label: "عمليات CHARA Match",
      description: "عدد الأيام التي تُحفظ فيها عملية CHARA Match لصاحب عمل (ما طُلب والملخص والمطابقات مع أسبابها).",
    },
  },
  pl: {
    document_access_log: {
      label: "Dziennik dostępu do dokumentów",
      description: "Dni przechowywania zapisu o tym, kto otworzył dokument kandydata.",
    },
    notifications: {
      label: "Powiadomienia",
      description: "Dni przechowywania powiadomienia i zapisu jego e-maila od ich utworzenia.",
    },
    billing_provider_events: {
      label: "Zdarzenia dostawcy płatności",
      description: "Dni przechowywania wiadomości otrzymanych od dostawcy płatności.",
    },
    security_events: {
      label: "Zdarzenia bezpieczeństwa",
      description: "Dni przechowywania zdarzenia bezpieczeństwa, np. odrzuconego żądania.",
    },
    audit_log: {
      label: "Dziennik audytu",
      description: "Dni przechowywania wpisu audytu: sześć lat ustawowego przechowywania, zmiana tylko przez zweryfikowaną migrację.",
    },
    organization_invitations: {
      label: "Zaproszenia do firmy",
      description: "Dni przechowywania zaproszenia po jego przyjęciu lub wygaśnięciu.",
    },
    deleted_worker_documents: {
      label: "Usunięte dokumenty kandydatów",
      description: "Dni przechowywania zapisu dokumentu usuniętego przez kandydata po usunięciu pliku.",
    },
    login_failures: {
      label: "Liczniki nieudanych logowań",
      description: "Dni przechowywania licznika nieudanych logowań od ostatniej nieudanej próby.",
    },
    cron_job_run_details: {
      label: "Historia harmonogramu",
      description: "Dni przechowywania historii zaplanowanych zadań.",
    },
    account_ops_archive: {
      label: "Nieudane zadania kont",
      description: "Dni przechowywania nieudanego zadania konta do przeglądu.",
    },
    closed_reports: {
      label: "Zamknięte zgłoszenia",
      description: "Dni przechowywania zgłoszenia po podjęciu działań lub jego odrzuceniu.",
    },
    inactive_worker_data: {
      label: "Nieaktywne konta kandydatów",
      description: "Dni bez aktywności, po których konto kandydata jest przeznaczane do usunięcia: zmiana tylko przez zweryfikowaną migrację.",
    },
    saved_jobs: {
      label: "Zapisane oferty pracy",
      description: "Dni przechowywania zapisanej oferty pracy po jej zamknięciu, obsadzeniu lub usunięciu.",
    },
    conversations: {
      label: "Rozmowy",
      description: "Dni przechowywania rozmowy wraz z wiadomościami od ostatniej wiadomości (24 miesiące, decyzja 5.4). Rozmowa z wiadomością objętą otwartym zgłoszeniem czeka na rozpatrzenie zgłoszenia.",
    },
    partner_responses: {
      label: "Odpowiedzi partnerów",
      description: "Dni przechowywania odpowiedzi partnera wraz z wersjami i dokumentami uzupełniającymi po zamknięciu lub realizacji zapotrzebowania.",
    },
    candidate_submissions: {
      label: "Zgłoszenia kandydatów",
      description: "Dni przechowywania zgłoszenia kandydata wraz z udostępnieniem CHARA Passport i historią po zamknięciu lub realizacji zapotrzebowania albo po jego wycofaniu, odrzuceniu lub wygaśnięciu.",
    },
    closed_requirements: {
      label: "Zamknięte zapotrzebowania",
      description: "Dni przechowywania zapotrzebowania kadrowego wraz z zaproszeniami, odpowiedziami i zgłoszeniami po jego zamknięciu lub realizacji.",
    },
    contact_requests: {
      label: "Prośby o kontakt",
      description: "Dni przechowywania prośby o kontakt po jej przyjęciu, wycofaniu lub wygaśnięciu albo od wysłania, dopóki oczekuje. Przyjęta prośba jest przechowywana tak długo jak jej rozmowa. Nigdy krócej niż okres, w którym firma nie może ponownie poprosić o kontakt.",
    },
    licence_evidence: {
      label: "Zastąpione dowody licencji",
      description: "Dni przechowywania pliku dowodu licencji po jego zastąpieniu lub usunięciu wpisu.",
    },
    partner_document_access_log: {
      label: "Dziennik dostępu do dowodów licencji",
      description: "Dni przechowywania zapisu o tym, kto otworzył dowody licencji partnera.",
    },
    profile_view_events: {
      label: "Zdarzenia wyświetleń profilu",
      description: "Dni przechowywania zapisu o wyświetleniu profilu partnera przez firmę. Pokazywane są tylko utworzone z niego liczby dzienne.",
    },
    org_analytics: {
      label: "Analityka firm",
      description: "Dni przechowywania dziennych liczb analityki firm, np. wyświetleń profilu.",
    },
    partner_searches: {
      label: "Statystyki wyszukiwania partnerów",
      description: "Dni przechowywania zapisu wyszukiwania partnerów (użyte filtry, kraj docelowy, liczba wyników; bez danych osobowych).",
    },
    closed_appeals: {
      label: "Rozpatrzone odwołania",
      description: "Dni przechowywania rozpatrzonego odwołania od decyzji moderacyjnej (uzasadnienie, wynik i powody) od wydania decyzji.",
    },
    data_exports: {
      label: "Eksporty danych",
      description: "Dni, przez które kopię danych użytkownika można pobrać od jej przygotowania; potem plik i żądanie są usuwane.",
    },
    job_order_metrics: {
      label: "Statystyki zleceń rekrutacyjnych",
      description: "Dni przechowywania tygodniowego zapisu partnerów korzystających ze zleceń rekrutacyjnych i odrzuconych odpowiedzi (liczby na firmę; bez danych osobowych).",
    },
    worker_search_log: {
      label: "Dziennik wyszukiwań w „Znajdź pracowników”",
      description: "Dni przechowywania zapisu wyszukiwania w „Znajdź pracowników” (organizacja, użytkownik, nazwy użytych filtrów i liczba wyników; bez danych pracowników).",
    },
    contact_request_declines: {
      label: "Odrzucone prośby o kontakt",
      description: "Dni przechowywania odrzuconej prośby o kontakt od odpowiedzi pracownika. Nigdy krócej niż okres, w którym firma nie może ponownie poprosić o kontakt.",
    },
    saved_worker_cards: {
      label: "Zapisane karty z „Znajdź pracowników”",
      description: "Dni przechowywania karty zapisanej przez organizację, gdy pracownik przestał ją pokazywać w „Znajdź pracowników”, licząc od zapisania lub od ukrycia karty przez pracownika, w zależności od tego, co nastąpiło później.",
    },
    match_runs: {
      label: "Uruchomienia CHARA Match",
      description: "Dni przechowywania uruchomienia CHARA Match pracodawcy (o co pytano, podsumowanie i dopasowania z uzasadnieniem).",
    },
  },
  cs: {
    document_access_log: {
      label: "Protokol přístupů k dokumentům",
      description: "Dny, po které se uchovává záznam o tom, kdo otevřel dokument kandidáta.",
    },
    notifications: {
      label: "Oznámení",
      description: "Dny, po které se oznámení a záznam o jeho e-mailu uchovávají od vytvoření.",
    },
    billing_provider_events: {
      label: "Události poskytovatele plateb",
      description: "Dny, po které se uchovávají zprávy přijaté od poskytovatele plateb.",
    },
    security_events: {
      label: "Bezpečnostní události",
      description: "Dny, po které se uchovává bezpečnostní událost, například odmítnutý požadavek.",
    },
    audit_log: {
      label: "Auditní protokol",
      description: "Dny, po které se uchovává auditní záznam: šest let zákonné archivace, mění se pouze schválenou migrací.",
    },
    organization_invitations: {
      label: "Pozvánky do společnosti",
      description: "Dny, po které se pozvánka uchovává po přijetí nebo vypršení.",
    },
    deleted_worker_documents: {
      label: "Smazané dokumenty kandidátů",
      description: "Dny, po které se uchovává záznam o dokumentu smazaném kandidátem poté, co jeho soubor zmizel.",
    },
    login_failures: {
      label: "Počítadla neúspěšných přihlášení",
      description: "Dny, po které se počítadlo neúspěšných přihlášení uchovává od posledního neúspěchu.",
    },
    cron_job_run_details: {
      label: "Historie plánovače",
      description: "Dny, po které se uchovává historie naplánovaných úloh.",
    },
    account_ops_archive: {
      label: "Neúspěšné úlohy účtů",
      description: "Dny, po které se neúspěšná úloha účtu uchovává ke kontrole.",
    },
    closed_reports: {
      label: "Uzavřená nahlášení",
      description: "Dny, po které se nahlášení uchovává po vyřízení nebo zamítnutí.",
    },
    inactive_worker_data: {
      label: "Neaktivní účty kandidátů",
      description: "Dny bez aktivity, po kterých je účet kandidáta navržen ke smazání: mění se pouze schválenou migrací.",
    },
    saved_jobs: {
      label: "Uložené nabídky práce",
      description: "Dny, po které se uložená nabídka uchovává po uzavření, obsazení nebo smazání nabídky.",
    },
    conversations: {
      label: "Konverzace",
      description: "Dny, po které se konverzace se zprávami uchovává od poslední zprávy (24 měsíců, rozhodnutí 5.4). Konverzace se zprávou, ke které existuje otevřené nahlášení, čeká na jeho vyřízení.",
    },
    partner_responses: {
      label: "Nabídky partnerů",
      description: "Dny, po které se nabídka partnera s verzemi a podpůrnými dokumenty uchovává po uzavření nebo naplnění požadavku.",
    },
    candidate_submissions: {
      label: "Předložení kandidátů",
      description: "Dny, po které se předložení kandidáta se sdílením CHARA Passport a historií uchovává po uzavření nebo naplnění požadavku, nebo po stažení, odmítnutí či vypršení.",
    },
    closed_requirements: {
      label: "Uzavřené požadavky",
      description: "Dny, po které se požadavek na pracovní sílu s pozvánkami, nabídkami a předloženími uchovává po uzavření nebo naplnění.",
    },
    contact_requests: {
      label: "Žádosti o kontakt",
      description: "Dny, po které se žádost o kontakt uchovává po přijetí, stažení nebo vypršení, nebo od odeslání, dokud čeká. Přijatá žádost zůstává, dokud zůstává její konverzace. Nikdy méně než dny, po které se společnost nesmí znovu ozvat.",
    },
    licence_evidence: {
      label: "Nahrazené doklady o licenci",
      description: "Dny, po které se soubor dokladu o licenci uchovává po nahrazení nebo odebrání záznamu.",
    },
    partner_document_access_log: {
      label: "Protokol přístupů k dokladům o licenci",
      description: "Dny, po které se uchovává záznam o tom, kdo otevřel doklady o licenci partnera.",
    },
    profile_view_events: {
      label: "Události zobrazení profilu",
      description: "Dny, po které se uchovává záznam, že společnost zobrazila profil partnera. Zobrazují se pouze denní počty z něj vytvořené.",
    },
    org_analytics: {
      label: "Analytika společností",
      description: "Dny, po které se uchovávají denní počty analytiky společností, například zobrazení profilu.",
    },
    partner_searches: {
      label: "Statistiky vyhledávání partnerů",
      description: "Dny, po které se uchovává záznam o vyhledávání partnerů (použité filtry, cílová země, počet výsledků; nic osobního).",
    },
    closed_appeals: {
      label: "Rozhodnutá odvolání",
      description: "Dny, po které se rozhodnuté odvolání proti rozhodnutí moderování (důvody, výsledek a odůvodnění) uchovává po rozhodnutí.",
    },
    data_exports: {
      label: "Exporty dat",
      description: "Dny, po které lze kopii dat uživatele stáhnout od jejího připravení; poté se soubor i žádost smažou.",
    },
    job_order_metrics: {
      label: "Statistiky náborových zakázek",
      description: "Dny, po které se uchovává týdenní záznam o partnerech používajících náborové zakázky a o odmítnutých nabídkách (počty na společnost; nic osobního).",
    },
    worker_search_log: {
      label: "Protokol vyhledávání v „Najít pracovníky“",
      description: "Dny, po které se uchovává záznam o vyhledávání v „Najít pracovníky“ (organizace, uživatel, názvy použitých filtrů a počet výsledků; žádné údaje pracovníků).",
    },
    contact_request_declines: {
      label: "Odmítnuté žádosti o kontakt",
      description: "Dny, po které se odmítnutá žádost o kontakt uchovává od odpovědi pracovníka. Nikdy méně než dny, po které se společnost nesmí znovu ozvat.",
    },
    saved_worker_cards: {
      label: "Uložené karty z „Najít pracovníky“",
      description: "Dny, po které se karta uložená organizací uchovává poté, co ji pracovník přestal zobrazovat v „Najít pracovníky“, počítáno od uložení nebo od skrytí karty pracovníkem, podle toho, co nastalo později.",
    },
    match_runs: {
      label: "Spuštění CHARA Match",
      description: "Dny, po které se uchovává spuštění CHARA Match zaměstnavatele (na co se ptal, souhrn a shody s odůvodněním).",
    },
  },
  de: {
    document_access_log: {
      label: "Dokumentzugriffsprotokoll",
      description: "Tage, die ein Eintrag darüber, wer ein Kandidatendokument geöffnet hat, aufbewahrt wird.",
    },
    notifications: {
      label: "Benachrichtigungen",
      description: "Tage, die eine Benachrichtigung und ihr E-Mail-Eintrag nach ihrer Erstellung aufbewahrt werden.",
    },
    billing_provider_events: {
      label: "Ereignisse des Zahlungsanbieters",
      description: "Tage, die vom Zahlungsanbieter empfangene Nachrichten aufbewahrt werden.",
    },
    security_events: {
      label: "Sicherheitsereignisse",
      description: "Tage, die ein Sicherheitsereignis, etwa eine abgelehnte Anfrage, aufbewahrt wird.",
    },
    audit_log: {
      label: "Audit-Protokoll",
      description: "Tage, die ein Audit-Eintrag aufbewahrt wird: sechs Jahre gesetzliche Aufbewahrung, nur durch eine geprüfte Migration änderbar.",
    },
    organization_invitations: {
      label: "Unternehmenseinladungen",
      description: "Tage, die eine Einladung nach Annahme oder Ablauf aufbewahrt wird.",
    },
    deleted_worker_documents: {
      label: "Gelöschte Kandidatendokumente",
      description: "Tage, die der Eintrag eines von einem Kandidaten gelöschten Dokuments aufbewahrt wird, nachdem die Datei entfernt wurde.",
    },
    login_failures: {
      label: "Zähler fehlgeschlagener Anmeldungen",
      description: "Tage, die ein Zähler fehlgeschlagener Anmeldungen nach dem letzten Fehlschlag aufbewahrt wird.",
    },
    cron_job_run_details: {
      label: "Verlauf des Schedulers",
      description: "Tage, die der Verlauf der geplanten Jobs aufbewahrt wird.",
    },
    account_ops_archive: {
      label: "Fehlgeschlagene Kontojobs",
      description: "Tage, die ein fehlgeschlagener Kontojob zur Prüfung aufbewahrt wird.",
    },
    closed_reports: {
      label: "Geschlossene Meldungen",
      description: "Tage, die eine Meldung aufbewahrt wird, nachdem sie bearbeitet oder verworfen wurde.",
    },
    inactive_worker_data: {
      label: "Inaktive Kandidatenkonten",
      description: "Tage ohne Aktivität, nach denen ein Kandidatenkonto zur Löschung vorgesehen wird: nur durch eine geprüfte Migration änderbar.",
    },
    saved_jobs: {
      label: "Gespeicherte Stellen",
      description: "Tage, die eine gespeicherte Stelle aufbewahrt wird, nachdem die Stelle geschlossen, besetzt oder gelöscht wurde.",
    },
    conversations: {
      label: "Unterhaltungen",
      description: "Tage, die eine Unterhaltung mit ihren Nachrichten nach der letzten Nachricht aufbewahrt wird (24 Monate, Entscheidung 5.4). Eine Unterhaltung mit einer Nachricht, zu der eine offene Meldung besteht, wartet auf die Meldung.",
    },
    partner_responses: {
      label: "Partnerangebote",
      description: "Tage, die ein Partnerangebot mit seinen Versionen und Belegen aufbewahrt wird, nachdem sein Bedarf geschlossen oder erfüllt wurde.",
    },
    candidate_submissions: {
      label: "Kandidatenvorschläge",
      description: "Tage, die ein Kandidatenvorschlag mit der Freigabe seines CHARA Passport und seinem Verlauf aufbewahrt wird, nachdem sein Bedarf geschlossen oder erfüllt wurde oder nachdem er zurückgezogen, abgelehnt oder abgelaufen ist.",
    },
    closed_requirements: {
      label: "Geschlossene Bedarfe",
      description: "Tage, die ein Personalbedarf mit seinen Einladungen, Angeboten und Vorschlägen aufbewahrt wird, nachdem er geschlossen oder erfüllt wurde.",
    },
    contact_requests: {
      label: "Kontaktanfragen",
      description: "Tage, die eine Kontaktanfrage nach Annahme, Rücknahme oder Ablauf aufbewahrt wird, oder ab dem Versand, solange sie offen ist. Eine angenommene Anfrage bleibt, solange ihre Unterhaltung besteht. Nie weniger als die Tage, in denen das Unternehmen nicht erneut anfragen darf.",
    },
    licence_evidence: {
      label: "Ersetzte Lizenznachweise",
      description: "Tage, die eine Lizenznachweisdatei aufbewahrt wird, nachdem sie ersetzt oder ihr Eintrag entfernt wurde.",
    },
    partner_document_access_log: {
      label: "Zugriffsprotokoll für Lizenznachweise",
      description: "Tage, die ein Eintrag darüber, wer die Lizenznachweise eines Partners geöffnet hat, aufbewahrt wird.",
    },
    profile_view_events: {
      label: "Profilaufrufe",
      description: "Tage, die der Eintrag aufbewahrt wird, dass ein Unternehmen ein Partnerprofil angesehen hat. Angezeigt werden nur die daraus gebildeten Tageszahlen.",
    },
    org_analytics: {
      label: "Unternehmensanalysen",
      description: "Tage, die die Tageszahlen der Unternehmensanalysen, etwa Profilaufrufe, aufbewahrt werden.",
    },
    partner_searches: {
      label: "Statistik der Partnersuche",
      description: "Tage, die der Eintrag einer Partnersuche (verwendete Filter, Zielland, Anzahl der Ergebnisse; nichts Personenbezogenes) aufbewahrt wird.",
    },
    closed_appeals: {
      label: "Entschiedene Widersprüche",
      description: "Tage, die ein entschiedener Widerspruch gegen eine Moderationsentscheidung (Begründung, Ergebnis und Gründe) nach der Entscheidung aufbewahrt wird.",
    },
    data_exports: {
      label: "Datenexporte",
      description: "Tage, die eine Kopie der Daten eines Nutzers nach der Bereitstellung herunterladbar bleibt; danach werden Datei und Anfrage gelöscht.",
    },
    job_order_metrics: {
      label: "Statistik der Personalaufträge",
      description: "Tage, die der wöchentliche Eintrag über Partner, die Personalaufträge nutzen, und über abgelehnte Angebote (Zahlen je Unternehmen; nichts Personenbezogenes) aufbewahrt wird.",
    },
    worker_search_log: {
      label: "Suchprotokoll von „Arbeitskräfte finden“",
      description: "Tage, die der Eintrag einer Suche in „Arbeitskräfte finden“ (Organisation, Nutzer, Namen der verwendeten Filter und Anzahl der Ergebnisse; keine Daten von Arbeitskräften) aufbewahrt wird.",
    },
    contact_request_declines: {
      label: "Abgelehnte Kontaktanfragen",
      description: "Tage, die eine abgelehnte Kontaktanfrage nach der Antwort der Arbeitskraft aufbewahrt wird. Nie weniger als die Tage, in denen das Unternehmen nicht erneut anfragen darf.",
    },
    saved_worker_cards: {
      label: "Gespeicherte Karten aus „Arbeitskräfte finden“",
      description: "Tage, die eine von einer Organisation gespeicherte Karte aufbewahrt wird, sobald die Arbeitskraft sie nicht mehr in „Arbeitskräfte finden“ zeigt, gezählt ab dem Speichern oder ab dem Ausblenden durch die Arbeitskraft, je nachdem, was später ist.",
    },
    match_runs: {
      label: "Durchläufe von CHARA Match",
      description: "Tage, die ein Durchlauf von CHARA Match eines Arbeitgebers (Anfrage, Zusammenfassung und Treffer mit Begründung) aufbewahrt wird.",
    },
  },
});
