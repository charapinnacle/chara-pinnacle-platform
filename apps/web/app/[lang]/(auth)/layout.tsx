import { AuthBrandPanel } from "@/components/layout/auth-brand-panel";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { PageContainer } from "@/components/layout/page-container";
import { SiteShell } from "@/components/layout/site-shell";

export default async function AuthLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <SiteShell lang={lang} homeHref={`/${lang}`} languages={<LanguageSwitcher />}>
      <PageContainer layout="centered">
        {/* A wide card (the two-step setup) takes the page on its own: the brand panel is for logging in and signing up. */}
        <div className="group/auth grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start xl:gap-20 lg:has-data-wide:grid-cols-1">
          <div className="contents group-has-data-wide/auth:hidden">
            <AuthBrandPanel lang={lang} />
          </div>
          <div className="animate-rise lg:flex lg:min-h-[34rem] lg:flex-col lg:justify-center lg:group-has-data-wide/auth:min-h-0">
            {children}
          </div>
        </div>
      </PageContainer>
    </SiteShell>
  );
}
