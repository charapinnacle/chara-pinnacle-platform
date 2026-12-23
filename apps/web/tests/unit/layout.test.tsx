import { renderToStaticMarkup } from "react-dom/server";
import { isValidElement } from "react";
import { describe, expect, it, vi } from "vitest";
import RootLayout from "@/app/[lang]/layout";
import { SiteShell } from "@/components/layout/site-shell";
import { SkipLink } from "@/components/layout/skip-link";

vi.mock("next/server", () => ({ connection: async () => undefined }));
vi.mock("next/headers", () => ({ headers: async () => new Headers({ "x-pathname": "/en" }) }));
vi.mock("@/lib/dal/release", () => ({ releasedSwitches: async () => ["release_languages"] }));
vi.mock("@/lib/fonts", () => ({ geist: { variable: "font-geist-variable" }, notoArabic: { variable: "font-arabic-variable" } }));

describe("root layout language attribute (NFR-U1)", () => {
  it("sets the html lang from the route segment", async () => {
    const tree = await RootLayout({
      children: null,
      params: Promise.resolve({ lang: "en" }),
    });
    expect(isValidElement<{ lang: string }>(tree) && tree.type).toBe("html");
    expect(isValidElement<{ lang: string }>(tree) && tree.props.lang).toBe("en");
    expect(isValidElement<{ className: string }>(tree) && tree.props.className).toBe("font-geist-variable font-arabic-variable");
  });

  it("closes a translated page to the browser's own translation and leaves the English one open", async () => {
    const translate = async (lang: string) => {
      const tree = await RootLayout({ children: null, params: Promise.resolve({ lang }) });
      return isValidElement<{ translate?: string }>(tree) ? tree.props.translate : null;
    };
    expect(await translate("lt")).toBe("no");
    expect(await translate("ar")).toBe("no");
    expect(await translate("en")).toBeUndefined();
  });
});

describe("skip link and landmarks (NFR-U1)", () => {
  it("points at the main landmark that can receive focus", () => {
    const html = renderToStaticMarkup(
      <>
        <SkipLink lang="en" />
        <SiteShell homeHref="/en">content</SiteShell>
      </>,
    );
    expect(html).toContain('href="#main-content"');
    expect(html).toMatch(/<main id="main-content" tabindex="-1"/);
    expect(html).toContain("<header");
    expect(html).toContain("<footer");
  });
});
