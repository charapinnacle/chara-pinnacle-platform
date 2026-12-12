import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { JobSearchForm } from "@/components/jobs/job-search-form";

const suggestionsFor = vi.hoisted(() => vi.fn<(country: string, query: string) => never[]>(() => []));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/forms/use-city-suggestions", () => ({ useCitySuggestions: suggestionsFor }));

describe("JobSearchForm", () => {
  it("asks for every city of the country when a city is already chosen, so City works as a dropdown", () => {
    const html = renderToStaticMarkup(
      <JobSearchForm
        lang="en"
        query="country=AE&city=Dubai"
        occupations={[]}
        industries={[]}
        countries={[{ code: "AE", name: "United Arab Emirates" }]}
        currencies={[]}
      />,
    );
    expect(html).toContain('value="Dubai"');
    expect(suggestionsFor).toHaveBeenLastCalledWith("AE", "");
  });
});
