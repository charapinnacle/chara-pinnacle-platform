"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarClock, Mail, type LucideIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast, toastError } from "@/components/feedback/toast-store";
import { FormButton } from "@/components/forms/form-button";
import { RadioGroupField } from "@/components/forms/radio-group-field";
import { useServerFormSubmit } from "@/components/forms/use-server-form-submit";
import { saveNotificationSettings } from "@/lib/actions/notifications";
import { notificationSettingsMessages } from "@/lib/i18n/messages/worker/notification-settings";
import { useLang } from "@/lib/i18n/use-lang";
import { notificationSettingsSchema, type EmailDelivery, type NotificationSettings } from "@/lib/validation/notifications";

const GROUP_ID = "notification-delivery";

const icons = { immediate: Mail, daily_summary: CalendarClock } satisfies Record<EmailDelivery, LucideIcon>;

export function NotificationForm({ delivery }: { delivery: NotificationSettings["delivery"] }) {
  const lang = useLang();
  const t = notificationSettingsMessages(lang);
  const options = (Object.keys(icons) as EmailDelivery[]).map((value) => ({ value, icon: icons[value], ...t.delivery[value] }));
  const form = useForm<NotificationSettings>({
    resolver: zodResolver(notificationSettingsSchema(lang)),
    defaultValues: { delivery },
    shouldFocusError: false,
  });
  const { control, formState, handleSubmit, reset } = form;
  const { submit } = useServerFormSubmit(form, { failureTitle: t.notSaved, clearOnFailure: "delivery" });

  function save(values: NotificationSettings) {
    return submit(
      () => saveNotificationSettings(values),
      (result) => {
        if (result.done) {
          reset(values);
          toast({ title: t.saved });
        } else if (result.message) {
          toastError(t.notSaved, result.message);
        }
      },
    );
  }

  return (
    <form noValidate className="grid gap-4" onSubmit={handleSubmit(save)}>
      <RadioGroupField control={control} name="delivery" id={GROUP_ID} legend={t.delivery.legend} options={options} />
      <div>
        <FormButton type="submit" busy={formState.isSubmitting} className="w-full sm:w-auto">
          {t.save}
        </FormButton>
      </div>
    </form>
  );
}
