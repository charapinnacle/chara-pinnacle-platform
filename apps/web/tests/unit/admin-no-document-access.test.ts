import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");
const consoleDirectory = path.join(root, "app/[lang]/(admin)");
const FORBIDDEN = [
  "document-url",
  "worker_documents",
  "passport_shares",
  "passport-documents",
  "createSignedUrl",
  "document_access_grant",
  "v_my_document_access_log",
];
// The one module of the console that calls the broker: it opens the evidence of a partner's licence for the staff review
// (FR-J2 AC6, FR-J4 AC2) and sends no purpose but partner_review, which the database refuses for any candidate document.
const PARTNER_EVIDENCE = "lib/dal/partner-evidence.ts";
// And the module that opens a file a complainant sent with a complaint (20270401100100), with the purpose complaint_file
// only, which the database answers for complaint files alone.
const COMPLAINT_FILES = "lib/dal/complaint-files.ts";
// Every module the console imports is read, except shared infrastructure: the primitives, the environment and the Supabase clients.
const INFRASTRUCTURE = /^@\/(components\/ui\/|lib\/env|lib\/supabase\/|lib\/utils$)/;
const IMPORT = /(?:from|import)\s*\(?\s*["']((?:@\/|\.\.?\/)[^"']+)["']/g;
const EXTENSIONS = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

function sourceFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const full = path.join(directory, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

function resolve(from: string, specifier: string): string | undefined {
  const base = specifier.startsWith("@/") ? path.join(root, specifier.slice(2)) : path.resolve(path.dirname(from), specifier);
  return EXTENSIONS.map((extension) => base + extension).find((candidate) => existsSync(candidate) && statSync(candidate).isFile());
}

// The pages of the console and every module that they import, directly or through each other.
function reachable(): string[] {
  const seen = new Set<string>();
  const queue = sourceFiles(consoleDirectory);
  while (queue.length > 0) {
    const file = queue.pop() as string;
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, specifier] of readFileSync(file, "utf8").matchAll(IMPORT)) {
      const next = INFRASTRUCTURE.test(specifier) ? undefined : resolve(file, specifier);
      if (next) queue.push(next);
    }
  }
  return [...seen];
}

function offences(text: string): string[] {
  return FORBIDDEN.filter((word) => text.includes(word));
}

// The retention labels, in every language, are keyed by the retention entity, one of which is deleted_worker_documents:
// text, not access.
const RETENTION_LABELS = /^lib\/i18n\/messages\/admin\/retention-policies(\.\w\w)?\.ts$/;

function allowed(file: string, word: string): boolean {
  if (RETENTION_LABELS.test(file)) return word === "worker_documents";
  return (file === PARTNER_EVIDENCE || file === COMPLAINT_FILES) && word === "document-url";
}

describe("the source of the administration console", () => {
  const files = reachable().map((file) => path.relative(root, file));

  it("reaches the pages, the components, the actions and the DAL module of the console", () => {
    expect(files).toEqual(
      expect.arrayContaining([
        "app/[lang]/(admin)/admin/page.tsx",
        "app/[lang]/(admin)/admin/users/[id]/page.tsx",
        "components/admin/user-view.tsx",
        "lib/actions/admin-search.ts",
        "lib/dal/admin.ts",
      ]),
    );
  });

  it("contains no code that opens, signs, lists or logs a document", () => {
    const found = files.flatMap((file) =>
      offences(readFileSync(path.join(root, file), "utf8"))
        .filter((word) => !allowed(file, word))
        .map((word) => `${file}: ${word}`),
    );
    expect(found).toEqual([]);
  });

  it("lets the partner evidence module ask the broker for the staff review of a licence and for nothing else", () => {
    expect(files).toContain(PARTNER_EVIDENCE);
    const source = readFileSync(path.join(root, PARTNER_EVIDENCE), "utf8");
    expect([...source.matchAll(/purpose: "([a-z_]+)"/g)].map(([, purpose]) => purpose)).toEqual(["partner_review"]);
    expect(source).not.toMatch(/documentId|passport|createSignedUrl/);
  });

  it("lets the complaint files module ask the broker for a complaint file and for nothing else", () => {
    expect(files).toContain(COMPLAINT_FILES);
    const source = readFileSync(path.join(root, COMPLAINT_FILES), "utf8");
    expect([...source.matchAll(/purpose: "([a-z_]+)"/g)].map(([, purpose]) => purpose)).toEqual(["complaint_file"]);
    expect(source).not.toMatch(/documentId|licenceId|passport|createSignedUrl/);
  });

  it("imports no module whose path names a document or a storage client", () => {
    expect(files.filter((file) => /document|storage/i.test(file))).toEqual([]);
  });

  it("is checked by a scan that finds every one of the words", () => {
    expect(offences(FORBIDDEN.join(" "))).toEqual(FORBIDDEN);
    expect(offences('await supabase.storage.from("x").createSignedUrl(path, 60)')).toEqual(["createSignedUrl"]);
  });
});
