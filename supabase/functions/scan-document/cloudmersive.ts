// The virus scan of Cloudmersive (OPEN_QUESTIONS.md O4, chosen 2026-12-04): the whole file is sent to its scan endpoint and
// a CleanResult of true is clean, false infected. Any other answer throws, so the row stays pending and the database
// announces it again a minute later.
export type VirusScan = (file: Blob, fileName: string) => Promise<"clean" | "infected">;

const DEFAULT_BASE_URL = "https://api.cloudmersive.com";
const TIMEOUT_MS = 30_000;

export function cloudmersiveScan(apiKey: string, fetchFn: typeof fetch, baseUrl = DEFAULT_BASE_URL): VirusScan {
  return async (file, fileName) => {
    const form = new FormData();
    form.append("inputFile", file, fileName);
    const response = await fetchFn(`${baseUrl.replace(/\/+$/, "")}/virus/scan/file`, {
      method: "POST",
      headers: { Apikey: apiKey },
      body: form,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`virus scan answered ${response.status}`, { cause: { status: response.status } });
    }
    const { CleanResult: clean } = (await response.json().catch(() => ({}))) as { CleanResult?: unknown };
    if (typeof clean !== "boolean") throw new Error("virus scan gave no verdict", { cause: { code: "bad_response" } });
    return clean ? "clean" : "infected";
  };
}
