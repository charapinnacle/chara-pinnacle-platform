import { Notice } from "@/components/forms/notice";
import { TextLink } from "@/components/forms/text-link";
import { applyFormMessages } from "@/lib/i18n/messages/worker/apply-form";

export function NotAcceptingNotice({ lang }: { lang: string }) {
  const t = applyFormMessages(lang);
  return (
    <Notice tone="error" role="alert" className="grid gap-2">
      <p className="font-semibold">{t.notAccepting}</p>
      <TextLink standalone href={`/${lang}/jobs`}>
        {t.findVacancies}
      </TextLink>
    </Notice>
  );
}
