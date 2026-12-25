import { BrandLink } from "@/components/layout/brand";
import { MAIN_CONTENT_ID } from "@/components/layout/skip-link";
import { copyrightLine } from "@/lib/brand";

type AppShellProps = {
  homeHref: string;
  headerActions?: React.ReactNode;
  sidebar?: React.ReactNode;
  footerLinks?: React.ReactNode;
  languages?: React.ReactNode;
  children: React.ReactNode;
};

const column = "mx-auto w-full max-w-content px-4 sm:px-6 lg:px-10";

// The frame of the signed-in area and the console: from 1024 px a sidebar with the brand, the navigation and the
// identity at its foot; a top bar with the account menu (below 1024 px the brand and the menu button); the page in a
// column of at most 75 rem; one small line of legal links at the bottom.
export function AppShell({ homeHref, headerActions, sidebar, footerLinks, languages, children }: AppShellProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[var(--spacing-sidebar)_minmax(0,1fr)]">
      <div className="hidden border-e bg-secondary/50 lg:block">
        <aside className="sticky top-0 flex h-dvh flex-col">
          <div className="flex min-h-16 items-center px-5">
            <BrandLink href={homeHref} />
          </div>
          {sidebar}
        </aside>
      </div>
      <div className="flex min-h-dvh min-w-0 flex-col">
        {/* No blur below 1024 px: a backdrop filter would hold the menu that opens without JavaScript inside the header. */}
        <header data-app-header className="sticky top-0 z-30 border-b bg-background lg:bg-background/85 lg:backdrop-blur-md">
          <div className={`${column} flex min-h-18 items-center justify-between gap-x-4 lg:min-h-16 lg:justify-end`}>
            <BrandLink href={homeHref} className="lg:hidden" />
            {headerActions}
          </div>
        </header>
        <main id={MAIN_CONTENT_ID} tabIndex={-1} className="flex flex-1 flex-col outline-none">
          <div className={`${column} flex flex-1 flex-col py-8 lg:py-10`}>{children}</div>
        </main>
        <footer className="border-t">
          <div className={`${column} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-4 text-small text-muted-foreground`}>
            {footerLinks}
            <div className="flex flex-wrap items-center gap-x-4">
              {languages}
              <p>{copyrightLine()}</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
