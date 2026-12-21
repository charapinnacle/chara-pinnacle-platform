"use server";

import {
  searchAudit,
  searchOrganizations,
  searchUsers,
  type AuditRow,
  type OrganizationRow,
  type Page,
  type UserRow,
} from "@/lib/dal/admin";
import { searchJobs, type JobRow } from "@/lib/dal/admin-jobs";
import { requirePlatformRole } from "@/lib/dal/session";
import { requestLang } from "@/lib/i18n/server";
import {
  auditFilterSchema,
  jobCursorSchema,
  nameCursorSchema,
  searchTermSchema,
  timeCursorSchema,
  type AuditFilterForm,
  type JobCursor,
  type NameCursor,
  type TimeCursor,
} from "@/lib/validation/admin";

type Answer<Row, Cursor> = { ok: true; page: Page<Row, Cursor> } | { ok: false };

// A search the database refuses or cannot answer is a failure the page shows with a retry: only the code of the cause is
// logged, since its message and details can carry what was searched for, and nothing of it is sent.
async function answer<Row, Cursor>(what: string, read: () => Promise<Page<Row, Cursor>>): Promise<Answer<Row, Cursor>> {
  try {
    return { ok: true, page: await read() };
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined;
    console.error(`${what} failed`, { code: typeof cause === "object" && cause !== null && "code" in cause ? cause.code : undefined });
    return { ok: false };
  }
}

export async function searchUsersAction(term: string, after: NameCursor): Promise<Answer<UserRow, NonNullable<NameCursor>>> {
  const lang = await requestLang();
  await requirePlatformRole(lang, ["admin", "trust_safety"]);
  const parsed = searchTermSchema(lang).safeParse(term);
  const cursor = nameCursorSchema.safeParse(after);
  if (!parsed.success || !cursor.success) return { ok: false };
  return answer("The user search", () => searchUsers(parsed.data, cursor.data));
}

export async function searchOrganizationsAction(
  term: string,
  after: NameCursor,
): Promise<Answer<OrganizationRow, NonNullable<NameCursor>>> {
  const lang = await requestLang();
  await requirePlatformRole(lang, ["admin", "trust_safety"]);
  const parsed = searchTermSchema(lang).safeParse(term);
  const cursor = nameCursorSchema.safeParse(after);
  if (!parsed.success || !cursor.success) return { ok: false };
  return answer("The organisation search", () => searchOrganizations(parsed.data, cursor.data));
}

export async function searchJobsAction(term: string, after: JobCursor): Promise<Answer<JobRow, NonNullable<JobCursor>>> {
  const lang = await requestLang();
  await requirePlatformRole(lang, ["trust_safety"]);
  const parsed = searchTermSchema(lang).safeParse(term);
  const cursor = jobCursorSchema.safeParse(after);
  if (!parsed.success || !cursor.success) return { ok: false };
  return answer("The vacancy search", () => searchJobs(parsed.data, cursor.data));
}

export async function searchAuditAction(
  filter: AuditFilterForm,
  after: TimeCursor,
): Promise<Answer<AuditRow, NonNullable<TimeCursor>>> {
  const lang = await requestLang();
  await requirePlatformRole(lang, ["admin"]);
  const parsed = auditFilterSchema(lang).safeParse(filter);
  const cursor = timeCursorSchema.safeParse(after);
  if (!parsed.success || !cursor.success) return { ok: false };
  return answer("The audit search", () => searchAudit(parsed.data, cursor.data));
}
