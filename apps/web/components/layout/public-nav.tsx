import Link from "next/link";
import { FormButton } from "@/components/forms/form-button";
import { LinkButton } from "@/components/layout/link-button";
import { SiteMenu } from "@/components/layout/site-menu";
import { signOut } from "@/lib/actions/login";
import { getPostJobHref } from "@/lib/dal/organizations";
import { releasedSwitches } from "@/lib/dal/release";
import { getCurrentUser } from "@/lib/dal/session";
import { forAccountKind, guestLinks, releasedHeaderLinks } from "@/lib/public/navigation";
import { homePath } from "@/lib/routes";
import { cn } from "@/lib/utils";

const linkClassName =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-small font-medium text-foreground transition-colors duration-150 hover:bg-secondary";

// The directories read quieter than the account items, as section links beside the logo.
const sectionLinkClassName =
  "inline-flex min-h-11 items-center rounded-lg px-3 text-small font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground";

const [signIn, signUp] = guestLinks;

// A plain form around the server action instead of LogoutButton: a visitor downloads no log-out code, and it works without
// JavaScript.
async function logOut() {
  "use server";
  await signOut();
}

function LogOut({ className, buttonClassName }: { className?: string; buttonClassName?: string }) {
  return (
    <form action={logOut} className={className}>
      <FormButton type="submit" variant="secondary" className={cn("min-h-11 w-full min-w-0 px-3 text-small", buttonClassName)}>
        Log out
      </FormButton>
    </form>
  );
}

// The account items of the header: Sign in for a visitor (the login page links to the sign-up), the way back to their own
// area for a signed-in person, with Log out from 768 px (in the menu on a phone). Not behind a Suspense boundary: React
// streams a finished boundary separately once the page passes about 12.8 kB of HTML, and a streamed part stays hidden
// without JavaScript and appears only after the load event with it.
function AccountItems({ lang, area }: { lang: string; area: string | null }) {
  if (!area) {
    return (
      <li className="lg:ms-3">
        <Link href={`/${lang}/${signIn.path}`} className={linkClassName}>
          {signIn.label}
        </Link>
      </li>
    );
  }
  return (
    <>
      <li className="max-xs:hidden lg:ms-3">
        <Link href={area} className={linkClassName}>
          Go to my area
        </Link>
      </li>
      <li className="max-md:hidden">
        <LogOut />
      </li>
    </>
  );
}

function MenuActions({ lang, area, postJobHref }: { lang: string; area: string | null; postJobHref: string | null }) {
  return (
    <div className="grid grid-cols-2 gap-2.5 border-t pt-4 pb-6">
      {postJobHref ? (
        <LinkButton href={postJobHref} prefetch={false} className="col-span-2 xs:hidden">
          Post a job
        </LinkButton>
      ) : null}
      {area ? (
        <>
          <LinkButton href={area} variant="secondary">
            Go to my area
          </LinkButton>
          <LogOut className="grid" buttonClassName="py-2 text-base" />
        </>
      ) : (
        <>
          <LinkButton href={`/${lang}/${signIn.path}`} variant="secondary">
            {signIn.label}
          </LinkButton>
          <LinkButton href={`/${lang}/${signUp.path}`}>{signUp.label}</LinkButton>
        </>
      )}
    </div>
  );
}

// The public header: from 1024 px the audience links, Sign in and Post a job together at the right, and no Menu.
// Below 1024 px the logo, Post a job, Sign in and Menu stay (Log out from 768 px), and Menu opens the panel with the same
// links as the wide header and the account actions; below 420 px Post a job moves into the panel.
export async function PublicNav({ lang }: { lang: string }) {
  const [user, postJobHref, released] = await Promise.all([getCurrentUser(), getPostJobHref(lang), releasedSwitches()]);
  const area = user ? homePath(lang, user.accountKind) : null;
  const audiences = forAccountKind(releasedHeaderLinks(released), user?.accountKind);
  return (
    <div className="flex flex-1 items-center gap-1">
      <nav aria-label="Main" className="flex-1">
        <ul className="flex items-center justify-end gap-1">
          {audiences.map(({ path, label }) => (
            <li key={path} className="max-lg:hidden">
              <Link href={`/${lang}/${path}`} className={sectionLinkClassName}>
                {label}
              </Link>
            </li>
          ))}
          <AccountItems lang={lang} area={area} />
          {/* Post a job leads into the signed-in area: prefetching it would load the whole app shell on every public page. */}
          {postJobHref ? (
            <li className="max-xs:hidden">
              <LinkButton href={postJobHref} prefetch={false} size="default" className="ms-1 min-h-11 px-5">
                Post a job
              </LinkButton>
            </li>
          ) : null}
        </ul>
      </nav>
      <SiteMenu homeHref={`/${lang}`}>
        {audiences.length > 0 ? (
          <nav aria-label="Explore" className="py-2">
            <ul className="divide-y">
              {audiences.map(({ path, label }) => (
                <li key={path}>
                  <Link
                    href={`/${lang}/${path}`}
                    className="flex min-h-12 items-center text-base font-medium transition-colors duration-150 hover:text-brand-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
        <MenuActions lang={lang} area={area} postJobHref={postJobHref} />
      </SiteMenu>
    </div>
  );
}
