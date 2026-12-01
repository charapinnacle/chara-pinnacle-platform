import "server-only";
import { adminClient, failure } from "@/lib/dal/admin";

type ModerationCounts = { suspendedUsers: number; suspendedOrganizations: number; hiddenVacancies: number };

// The people who hold an active platform staff role now (Platform Administrator only).
export async function staffCount(): Promise<number> {
  const supabase = await adminClient();
  const { data, error } = await supabase.rpc("admin_staff_count");
  if (error) throw failure("The staff count", error);
  return data;
}

// What is suspended or hidden now (Trust & Safety Administrator only).
export async function moderationCounts(): Promise<ModerationCounts> {
  const supabase = await adminClient();
  const { data, error } = await supabase.rpc("admin_moderation_counts");
  if (error) throw failure("The moderation counts", error);
  const [row] = data;
  return { suspendedUsers: row.suspended_users, suspendedOrganizations: row.suspended_organizations, hiddenVacancies: row.hidden_vacancies };
}

export type PlatformCounts = {
  usersTotal: number;
  workers: number;
  companyUsers: number;
  usersWithoutKind: number;
  newUsers7d: number;
  newUsers30d: number;
  signedIn24h: number;
  signedIn7d: number;
  signedIn30d: number;
  employers: number;
  recruitmentCompanies: number;
  staffingCompanies: number;
  partnersOnboarding: number;
  partnersWaiting: number;
  partnersListed: number;
  partnersDeclined: number;
  searchableWorkers: number;
  openVacancies: number;
  applicationsTotal: number;
  applications30d: number;
  openRequirements: number;
  partnerResponses: number;
  activeSubscriptions: number;
};

// The system-wide figures of the dashboard (Platform Administrator only).
export async function platformCounts(): Promise<PlatformCounts> {
  const supabase = await adminClient();
  const { data, error } = await supabase.rpc("admin_platform_counts");
  if (error) throw failure("The platform figures", error);
  const [row] = data;
  return {
    usersTotal: row.users_total,
    workers: row.workers,
    companyUsers: row.company_users,
    usersWithoutKind: row.users_without_kind,
    newUsers7d: row.new_users_7d,
    newUsers30d: row.new_users_30d,
    signedIn24h: row.signed_in_24h,
    signedIn7d: row.signed_in_7d,
    signedIn30d: row.signed_in_30d,
    employers: row.employers,
    recruitmentCompanies: row.recruitment_companies,
    staffingCompanies: row.staffing_companies,
    partnersOnboarding: row.partners_onboarding,
    partnersWaiting: row.partners_waiting,
    partnersListed: row.partners_listed,
    partnersDeclined: row.partners_declined,
    searchableWorkers: row.searchable_workers,
    openVacancies: row.open_vacancies,
    applicationsTotal: row.applications_total,
    applications30d: row.applications_30d,
    openRequirements: row.open_requirements,
    partnerResponses: row.partner_responses,
    activeSubscriptions: row.active_subscriptions,
  };
}
