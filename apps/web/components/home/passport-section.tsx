import { Band } from "@/components/public/band";
import { FactList } from "@/components/public/fact-list";
import { SectionHeading } from "@/components/public/section-heading";
import { homeMessages } from "@/lib/i18n/messages/public/home";

export function PassportSection({ lang }: { lang: string }) {
  const t = homeMessages(lang).passport;
  return (
    <Band aria-labelledby="home-passport-heading" className="grid gap-12 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <SectionHeading id="home-passport-heading" eyebrow={t.eyebrow} title={t.title} />
      </div>
      <div className="lg:col-span-6 lg:col-start-7">
        <FactList label={t.factsLabel} facts={t.facts} />
      </div>
    </Band>
  );
}
