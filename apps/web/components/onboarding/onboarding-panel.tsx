import { PartnerSteps, type PartnerStepNavigation } from "@/components/onboarding/onboarding-steps";
import { StepHeading } from "@/components/onboarding/step-heading";
import type { Locale } from "@/lib/i18n/locale";
import { onboardingStepsMessages } from "@/lib/i18n/messages/onboarding/steps";
import { cn } from "@/lib/utils";

type OnboardingPanelProps = {
  lang: Locale;
  steps?: React.ReactNode;
  // A step of the partner journey (FR-J1): the wide layout with the steps beside the form instead of above it.
  partnerStep?: { current: number; reopened?: readonly number[] } & PartnerStepNavigation;
  title: string;
  description?: string;
  // The two-step setup, whose QR code sits beside its steps.
  wide?: boolean;
  children?: React.ReactNode;
};

export function OnboardingPanel({ lang, steps, partnerStep, title, description, wide, children }: OnboardingPanelProps) {
  const heading = (
    <div className="grid gap-2">
      <StepHeading title={title} />
      {description ? <p className="text-body leading-relaxed text-pretty text-muted-foreground">{description}</p> : null}
    </div>
  );
  if (partnerStep) {
    return (
      <div className="partner-step grid animate-rise gap-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start lg:gap-10">
        <aside className="grid gap-4 lg:sticky lg:top-8">
          <PartnerSteps lang={lang} {...partnerStep} />
          <p className="text-caption leading-relaxed text-muted-foreground max-lg:hidden">
            {onboardingStepsMessages(lang).eachStepSaved}
          </p>
        </aside>
        <div className="grid min-w-0 gap-6">
          {heading}
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className={cn("mx-auto grid w-full animate-rise gap-8 sm:rounded-card sm:border sm:bg-card sm:p-card-3xl sm:shadow-card", wide ? "max-w-2xl" : "max-w-[35rem]")}>
      {steps}
      {heading}
      {children}
    </div>
  );
}
