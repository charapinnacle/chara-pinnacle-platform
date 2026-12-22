import type { Database } from "@chara-pinnacle/db-types";
import { StatusBadge } from "@/components/feedback/status-badge";
import { adminMessages } from "@/lib/i18n/messages/admin/common";
import { moderationTones } from "@/lib/jobs/presentation";

export function JobModerationBadge({ state, lang }: { state: Database["public"]["Enums"]["job_moderation_state"]; lang: string }) {
  return <StatusBadge status={moderationTones[state]}>{adminMessages(lang).jobModeration[state]}</StatusBadge>;
}
