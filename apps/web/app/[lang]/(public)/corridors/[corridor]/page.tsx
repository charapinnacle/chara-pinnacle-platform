import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { CorridorView } from "@/components/corridors/corridor-view";
import { corridorPath, countryName, parseCorridorSlug } from "@/lib/corridors/presentation";
import { getCorridor } from "@/lib/dal/corridors";
import { isReleased } from "@/lib/dal/release";
import { asLocale } from "@/lib/i18n/locale";
import { corridorPageMetadata } from "@/lib/seo/metadata";

async function readCorridor(slug: string) {
  const address = parseCorridorSlug(slug);
  if (!address || !(await isReleased("release_corridors"))) return null;
  const corridor = await getCorridor(address.source, address.destination);
  return corridor ? { address, corridor } : null;
}

export async function generateMetadata({ params }: PageProps<"/[lang]/corridors/[corridor]">): Promise<Metadata> {
  const { lang, corridor } = await params;
  const read = await readCorridor(corridor);
  if (!read) return {};
  // The database names the countries in English; the title and the description name them in the page's language.
  const { source_country, source_name, destination_country, destination_name } = read.corridor;
  return corridorPageMetadata(lang, {
    ...read.corridor,
    source_name: countryName(source_country, source_name, asLocale(lang)),
    destination_name: countryName(destination_country, destination_name, asLocale(lang)),
  });
}

// One corridor (brief section 18) at /corridors/ph-de; the upper-case spelling redirects there. A corridor with fewer
// partners than the threshold is not listed, but its page answers in the suppressed form so that a link never breaks.
// Codes that are not two different countries are not found, and so is every corridor while release_corridors is off.
export default async function CorridorPage({ params }: PageProps<"/[lang]/corridors/[corridor]">) {
  const { lang, corridor: slug } = await params;
  const read = await readCorridor(slug);
  if (!read) notFound();
  const { address, corridor } = read;
  if (!address.canonical) permanentRedirect(corridorPath(lang, address.source, address.destination));
  const directories = await isReleased("release_partner_directories");
  return <CorridorView lang={asLocale(lang)} corridor={corridor} directories={directories} />;
}
