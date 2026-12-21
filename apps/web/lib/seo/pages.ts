import { staticPageMessages } from "@/lib/i18n/messages/public/static-pages";

const paths = {
  home: "",
  jobs: "jobs",
  pricing: "pricing",
  howItWorks: "how-it-works",
  employers: "employers",
  trustSafety: "trust-safety",
  about: "about",
  contact: "contact",
  imprint: "imprint",
} as const;

export type StaticPageKey = keyof typeof paths;

// The nine static public pages: the path after the language, the title and the description of each. The metadata of a
// page and the sitemap read this one list, so a page that is in the sitemap has the metadata it was listed with.
export function staticPages(lang: string): Record<StaticPageKey, { path: string; title: string; description: string }> {
  const texts = staticPageMessages(lang);
  return Object.fromEntries(
    (Object.keys(paths) as StaticPageKey[]).map((key) => [key, { path: paths[key], ...texts[key] }]),
  ) as Record<StaticPageKey, { path: string; title: string; description: string }>;
}
