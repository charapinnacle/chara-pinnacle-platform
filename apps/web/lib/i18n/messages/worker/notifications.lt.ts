import { formatCount } from "@/lib/i18n/format";
import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./notifications";

export default {
  title: "Pranešimai",
  description: "Naujienos apie jūsų paskyrą ir jūsų veiklą platformoje, naujausios viršuje.",
  settingsLink: "Pranešimų nustatymai",
  undeliverableTitle: "Nepavyko pristatyti el. laiškų jūsų adresu",
  undeliverableBody: "Patikrinkite, ar jūsų el. pašto adresas teisingas. Kol jis nepasikeis, pranešimai rodomi tik čia.",
  loadError: "Nepavyko įkelti jūsų pranešimų",
  notMarked: "Pranešimai nepažymėti kaip perskaityti",
  markedRead: "Pažymėta kaip perskaityta",
  allMarkedRead: "Visi pranešimai pažymėti kaip perskaityti",
  noMoreOnPage: "Šiame puslapyje daugiau pranešimų nėra",
  backToFirst: "Atgal į pirmą puslapį",
  empty: "Pranešimų dar nėra",
  emptyDescription: "Čia rodomos naujienos apie jūsų paskyrą ir jūsų veiklą platformoje.",
  unreadOnPage: (count: number) => `Neperskaitytų šiame puslapyje: ${formatCount(count, "lt")}`,
  allRead: "Visi šio puslapio pranešimai perskaityti",
  markAllRead: "Pažymėti visus kaip perskaitytus",
  older: "Senesni pranešimai",
  unread: "Neperskaitytas: ",
  markRead: "Pažymėti kaip perskaitytą",
} satisfies Translation<typeof en>;
