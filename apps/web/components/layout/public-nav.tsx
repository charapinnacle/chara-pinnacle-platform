import Link from "next/link";
import { FormButton } from "@/components/forms/form-button";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { LinkButton } from "@/components/layout/link-button";
import { SiteMenu } from "@/components/layout/site-menu";
import { signOut } from "@/lib/actions/login";
import { getPostJobHref } from "@/lib/dal/organizations";
import { releasedSwitches } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { navigationMessages } from "@/lib/i18n/messages/common/navigation";
import { forAccountKind, guestLinks, releasedHeaderLinks } from "@/lib/public/navigation";
import { homePath } from "@/lib/routes";
import { cn } from "@/lib/utils";

const linkClassName =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-small font-medium whitespace-nowrap text-foreground transition-colors duration-150 hover:bg-secondary";

// The directories read quieter than the account items, as section links beside the logo.
const sectionLinkClassName =
  "inline-flex min-h-11 items-center rounded-lg px-2 text-small font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 hover:text-foreground";

// Each item of the open menu fades up a moment after the one before it: classes, not a style attribute, which the
// Content Security Policy blocks. Four links and the buttons at most. Only the menu opened by script (an open dialog)
// fades: the one opened without JavaScript shows at once.
const enterDelays = ["delay-[60ms]", "delay-[100ms]", "delay-[140ms]", "delay-[180ms]", "delay-[220ms]"];
const enter = (index: number) =>
  cn("transition-[opacity,translate] duration-500 ease-brand group-open/menu:starting:translate-y-2 group-open/menu:starting:opacity-0 motion-reduce:transition-none", enterDelays[index]);

// A plain form around the server action instead of LogoutButton: a visitor downloads no log-out code, and it works without
// JavaScript.
async function logOut() {
  "use server";
  await signOut();
}

function LogOut({ lang, className, buttonClassName }: { lang: string; className?: string; buttonClassName?: string }) {
  return (
    <form action={logOut} className={className}>
      <FormButton type="submit" variant="secondary" className={cn("min-h-11 w-full min-w-0 px-3 text-small", buttonClassName)}>
        {navigationMessages(lang).logOut}
      </FormButton>
    </form>
  );
}

// The account items of the header: Sign in for a visitor (the login page links to the sign-up), the way back to their own
// area for a signed-in person, with Log out from 768 px (in the menu on a phone). Not behind a Suspense boundary: React
// streams a finished boundary separately once the page passes about 12.8 kB of HTML, and a streamed part stays hidden
// without JavaScript and appears only after the load event with it.
function AccountItems({ lang, area }: { lang: string; area: string | null }) {
  const [signIn] = guestLinks(lang);
  if (!area) {
    return (
      <li className="xl:ms-3">
        <Link href={`/${lang}/${signIn.path}`} className={linkClassName}>
          {signIn.label}
        </Link>
      </li>
    );
  }
  return (
    <>
      <li className="max-xs:hidden xl:ms-3">
        <Link href={area} className={linkClassName}>
          {navigationMessages(lang).goToMyArea}
        </Link>
      </li>
      <li className="max-md:hidden">
        <LogOut lang={lang} />
      </li>
    </>
  );
}

// Post a job is the one filled button; the account buttons are outlined beside each other.
function MenuActions({ lang, area, postJobHref, delay }: { lang: string; area: string | null; postJobHref: string | null; delay: number }) {
  const t = navigationMessages(lang);
  const [signIn, signUp] = guestLinks(lang);
  return (
    <div className={cn("mt-8 grid max-w-md grid-cols-2 gap-3", enter(delay))}>
      {postJobHref ? (
        <LinkButton href={postJobHref} prefetch={false} className="col-span-2 sm:w-full sm:justify-self-stretch">
          {t.postAJob}
        </LinkButton>
      ) : null}
      {area ? (
        <>
          <LinkButton href={area} variant="secondary">
            {t.goToMyArea}
          </LinkButton>
          <LogOut lang={lang} className="grid" buttonClassName="py-2 text-base" />
        </>
      ) : (
        <>
          <LinkButton href={`/${lang}/${signIn.path}`} variant="secondary">
            {signIn.label}
          </LinkButton>
          <LinkButton href={`/${lang}/${signUp.path}`} variant="secondary">
            {signUp.label}
          </LinkButton>
        </>
      )}
    </div>
  );
}

// The public header: from 1280 px the audience links, the languages, Sign in and Post a job together at the right, and no
// Menu; narrower, the longest translations would not fit on one line. Below 1280 px the logo, Post a job, Sign in and Menu stay (Log out from 768 px), and Menu opens the panel with the same
// links as the wide header, Post a job and the account actions.
export async function PublicNav({ lang }: { lang: string }) {
  const [user, postJobHref, released] = await Promise.all([getCurrentUser(), getPostJobHref(lang), releasedSwitches()]);
  const area = user ? homePath(lang, user.accountKind) : null;
  const audiences = forAccountKind(releasedHeaderLinks(released, lang), user?.accountKind);
  const t = navigationMessages(lang);
  return (
    <div className="flex flex-1 items-center gap-1">
      <nav aria-label={t.main} className="flex-1">
        <ul className="flex items-center justify-end gap-1">
          {audiences.map(({ path, label }) => (
            <li key={path} className="max-xl:hidden">
              <Link href={`/${lang}/${path}`} className={sectionLinkClassName}>
                {label}
              </Link>
            </li>
          ))}
          <li className="max-xl:hidden">
            <LanguageSwitcher compact placement="below" />
          </li>
          <AccountItems lang={lang} area={area} />
          {/* Post a job leads into the signed-in area: prefetching it would load the whole app shell on every public page. */}
          {postJobHref ? (
            <li className="max-xs:hidden">
              <LinkButton href={postJobHref} prefetch={false} size="default" className="ms-1 min-h-11 px-5">
                {t.postAJob}
              </LinkButton>
            </li>
          ) : null}
        </ul>
      </nav>
      <SiteMenu homeHref={`/${lang}`}>
        {audiences.length > 0 ? (
          <nav aria-label={t.explore}>
            <ul>
              {audiences.map(({ path, label }, index) => (
                <li key={path} className={enter(index)}>
                  <Link
                    href={`/${lang}/${path}`}
                    className="flex min-h-14 items-center text-title transition-colors duration-150 hover:text-brand-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <MenuActions lang={lang} area={area} postJobHref={postJobHref} delay={audiences.length} />
        {/* Above: the list below the button starts at its end and would run off the screen. */}
        <LanguageSwitcher className="mt-6 self-start" />
      </SiteMenu>
    </div>
  );
}
