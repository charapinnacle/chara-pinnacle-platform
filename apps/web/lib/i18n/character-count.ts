import { type Locale } from "./locale";
import { formsMessages } from "./messages/common/forms";

// A text field's counter, written the same way on every form: "120 of 2,000 characters".
export function characterCount(used: number, max: number, lang: Locale): string {
  return formsMessages(lang).characterCount(used, max);
}
