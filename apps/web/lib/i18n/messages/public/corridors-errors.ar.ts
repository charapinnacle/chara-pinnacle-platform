import { type Translation } from "@/lib/i18n/messages";
import type { en } from "./corridors-errors";

export default {
  corridorsNotLoaded: "تعذّر تحميل ممرات القوى العاملة",
  corridorNotLoaded: "تعذّر تحميل ممر القوى العاملة",
  networkNotLoaded: "تعذّر تحميل شبكة القوى العاملة",
} satisfies Translation<typeof en>;
