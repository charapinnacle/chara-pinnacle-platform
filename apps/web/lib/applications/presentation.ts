import type { Database } from "@chara-pinnacle/db-types";
import { RECRUITMENT_DIRECTORY_PATH } from "@/lib/public/navigation";
import { type Locale } from "@/lib/i18n/locale";
import { applicationRefusalMessages } from "@/lib/i18n/messages/worker/application-refusals";
import { applicationStageMessages } from "@/lib/i18n/messages/worker/application-stages";
import type { StatusTone } from "@/lib/status-tone";

type ApplicationStatus = Database["public"]["Enums"]["application_status"];

// The English names, for the pages not yet translated; the others read applicationStatusLabel(status, lang).
export const applicationStatusLabels: Record<ApplicationStatus, string> = applicationStageMessages("en").status;

export function applicationStatusLabel(status: ApplicationStatus, lang: Locale): string {
  return applicationStageMessages(lang).status[status];
}

// The tone of each stage in a list, so that a reader can scan it; the label always says the stage in words.
export const applicationStatusTones: Record<ApplicationStatus, StatusTone> = {
  applied: "info",
  viewed: "neutral",
  shortlisted: "info",
  interview: "info",
  offer: "success",
  hired: "success",
  rejected: "neutral",
  withdrawn: "neutral",
};

// The order of the pipeline, which is the order of the labels above and so of the enum: the type of the labels makes a new
// stage a compile error there, and the board columns follow.
export const pipelineStages = Object.keys(applicationStatusLabels) as ApplicationStatus[];

export function formerCandidate(lang: Locale): string {
  return applicationStageMessages(lang).formerCandidate;
}

export function isApplicationStatus(value: unknown): value is ApplicationStatus {
  return typeof value === "string" && Object.hasOwn(applicationStatusLabels, value);
}

// The stages a list can be filtered by, in the order of the pipeline.
export function applicationStageOptionsIn(lang: Locale): { value: ApplicationStatus; label: string }[] {
  const labels = applicationStageMessages(lang).status;
  return pipelineStages.map((value) => ({ value, label: labels[value] }));
}

// Who made a change on the timeline: the candidate, the employer or the system, never a name.
export const eventActorRoles = ["you", "employer", "system"] as const;

export type EventActorRole = (typeof eventActorRoles)[number];

type ProfileField = "first_name" | "last_name" | "current_country" | "occupation_id";

const profileFieldSections: Record<ProfileField, string> = {
  first_name: "basics",
  last_name: "basics",
  current_country: "basics",
  occupation_id: "occupation",
};

export function isProfileField(name: string): name is ProfileField {
  return Object.hasOwn(profileFieldSections, name);
}

// The keys are the field names in the detail of CHARA_PROFILE_INCOMPLETE.
export function profileFieldsIn(lang: Locale): Record<ProfileField, { label: string; section: string }> {
  const labels = applicationRefusalMessages(lang).fields;
  return {
    first_name: { label: labels.first_name, section: profileFieldSections.first_name },
    last_name: { label: labels.last_name, section: profileFieldSections.last_name },
    current_country: { label: labels.current_country, section: profileFieldSections.current_country },
    occupation_id: { label: labels.occupation_id, section: profileFieldSections.occupation_id },
  };
}

// The English labels, for the pages not yet translated.

// Find Recruitment Partners for a worker from p_source going to p_destination (FR-Q5 AC7); without them, the directory.
export function licensedPartnersPath(lang: string, source?: string, destination?: string): string {
  const query = new URLSearchParams();
  if (source) query.set("sources_from", source);
  if (destination) query.set("destination", destination);
  const search = query.toString();
  return `/${lang}/${RECRUITMENT_DIRECTORY_PATH}${search ? `?${search}` : ""}`;
}
