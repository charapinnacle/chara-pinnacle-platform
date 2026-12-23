import { FooterColumns } from "@/components/layout/footer-links";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { PublicNav } from "@/components/layout/public-nav";
import { SiteShell } from "@/components/layout/site-shell";

export default async function PublicLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  return (
    <SiteShell homeHref={`/${lang}`} headerActions={<PublicNav lang={lang} />} footerLinks={<FooterColumns lang={lang} />} languages={<LanguageSwitcher />}>
      {children}
    </SiteShell>
  );
}
