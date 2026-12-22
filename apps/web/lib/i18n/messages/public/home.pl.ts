import { BRAND_NAME } from "@/lib/brand";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./home";

const B = BRAND_NAME;

export default {
  heading: "Globalna sieć pracy",
  lead: "Poznaj ludzi i firmy, które pomogą ci zbudować zespół.",
  passport: {
    eyebrow: "CHARA Passport",
    title: "Jeden profil zawodowy. Wiele możliwości.",
    factsLabel: "Co daje ci CHARA Passport",
    facts: [
      { title: "Jeden profil do każdej aplikacji", text: "Opisz swoją pracę raz, a potem aplikuj na dowolną ofertę bez ponownego wpisywania danych." },
      {
        title: "Ty decydujesz, kto widzi twoje dokumenty",
        text: "Dokumenty są domyślnie prywatne i udostępniane tylko pracodawcy, do którego wysyłasz aplikację.",
      },
      { title: "Widzisz, kto je otworzył", text: "Dziennik dostępu pokazuje, która organizacja otworzyła który dokument i kiedy." },
      { title: "Pracownicy nigdy nie płacą", text: "Tworzenie profilu, wyszukiwanie i aplikowanie są bezpłatne." },
    ],
  },
  statistics: {
    heading: "Globalna sieć pracy",
    workers: "Pracownicy",
    employers: "Pracodawcy",
    activeJobs: "Aktywne oferty pracy",
    countries: "Kraje",
  },
  closing: {
    title: "Twoi pracownicy. Twoja sieć. Jedna platforma.",
    join: `Dołącz do ${B}`,
    startHiring: "Zacznij zatrudniać",
  },
} satisfies Translation<typeof en>;
