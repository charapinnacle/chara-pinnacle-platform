"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/dal/session";
import { faultMessage, logFault } from "@/lib/fault";
import { applicationRefusalMessages } from "@/lib/i18n/messages/worker/application-refusals";
import { requestLang } from "@/lib/i18n/server";
import { logVacancy } from "@/lib/jobs/vacancy-log";
import { savedPath } from "@/lib/jobs/saved";
import { createClient } from "@/lib/supabase/server";
import { jobIdSchema } from "@/lib/validation/job";

type SavedJobResult = { message?: string };

// ON CONFLICT DO NOTHING keeps a repeated save a no-op, also when two presses arrive together.
export async function setSavedJob(jobId: string, saved: boolean): Promise<SavedJobResult> {
  const lang = await requestLang();
  const t = applicationRefusalMessages(lang);
  const id = jobIdSchema.safeParse(jobId);
  if (!id.success || typeof saved !== "boolean") return { message: t.notSavable };
  const user = await requireUser(lang);
  if (user.accountKind !== "worker") return { message: t.onlyCandidatesSave };

  const supabase = await createClient();
  const { error } = saved
    ? await supabase
        .from("saved_jobs")
        .upsert({ worker_user_id: user.id, job_id: id.data }, { onConflict: "worker_user_id,job_id", ignoreDuplicates: true })
    : await supabase.from("saved_jobs").delete().eq("worker_user_id", user.id).eq("job_id", id.data);
  if (error) {
    if (saved && error.code === "42501" && error.message.includes("row-level security")) {
      return { message: t.notSavable };
    }
    return { message: faultMessage(logFault("Change saved vacancy", error), lang) };
  }
  if (saved) logVacancy({ event: "vacancy_action", action: "save", jobId: id.data, viewer: "candidate" });
  revalidatePath(savedPath(lang));
  return {};
}
