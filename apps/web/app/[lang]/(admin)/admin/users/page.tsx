import type { Metadata } from "next";
import * as z from "zod";
import { UserList } from "@/components/admin/user-list";
import { UserSearch } from "@/components/admin/user-search";
import { PageHeader } from "@/components/layout/page-header";
import { listUsers, type UserListCursor } from "@/lib/dal/admin";
import { requirePlatformRole } from "@/lib/dal/session";
import { usersMessages } from "@/lib/i18n/messages/admin/users";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/users">): Promise<Metadata> {
  return { title: usersMessages((await params).lang).title, robots: { index: false } };
}

const cursorSchema = z.string().transform((value, context): UserListCursor => {
  const [created, id] = value.split("~");
  if (!z.iso.datetime({ offset: true }).safeParse(created).success || !z.uuid().safeParse(id).success) {
    context.addIssue({ code: "custom", message: "invalid cursor" });
    return z.NEVER;
  }
  return { created, id };
});

// The search of FR-F1 AC4 on top, and every account under it until a search is made, newest first, a page at a time:
// the address holds the page, and a page link that is not valid shows the first one.
export default async function UsersPage({ params, searchParams }: PageProps<"/[lang]/admin/users">) {
  const [{ lang }, { after }] = await Promise.all([params, searchParams]);
  await requirePlatformRole(lang, ["admin", "trust_safety"]);
  const cursor = cursorSchema.safeParse(after);
  const page = await listUsers(cursor.success ? cursor.data : null);
  return (
    <div className="grid gap-page">
      <PageHeader title={usersMessages(lang).title} />
      <UserSearch lang={lang} browse={<UserList lang={lang} rows={page.rows} next={page.next} first={!cursor.success} />} />
    </div>
  );
}
