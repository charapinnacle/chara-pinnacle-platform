import type { Page } from "@playwright/test";

// The body of every response of the site that p_page receives from now on, for a check that none holds a hidden text.
// A response still streaming when the page is left never ends; its body is given up after 20 s.
export function collectBodies(page: Page, baseURL: string | undefined): () => Promise<{ url: string; body: string }[]> {
  const bodies: Promise<{ url: string; body: string }>[] = [];
  page.on("response", (response) => {
    if (!baseURL || !response.url().startsWith(baseURL)) return;
    const text = Promise.race([response.text().catch(() => ""), new Promise<string>((resolve) => setTimeout(() => resolve(""), 20_000))]);
    bodies.push(text.then((body) => ({ url: response.url(), body })));
  });
  return () => Promise.all(bodies);
}
