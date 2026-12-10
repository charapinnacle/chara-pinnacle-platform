import { createLazyClient } from "@/lib/supabase/lazy-browser";

type Supabase = Awaited<ReturnType<typeof createLazyClient>>;
// Auth types these overrides as whole request options, but it merges them over the options of its own challenge.
type RequestOverrides = NonNullable<Parameters<Supabase["auth"]["mfa"]["webauthn"]["authenticate"]>[1]>;

export const PASSKEY_NOT_ADDED = "The passkey was not set up. Try again, or use an authenticator app instead.";
export const PASSKEY_NOT_CONFIRMED = "The passkey was not confirmed. Try again.";

// The browser talks to Auth itself because the passkey lives on the device. Auth's defaults ask for a security key on
// USB; the passkey of the phone or computer (Face ID, a fingerprint, the screen lock) is what is offered here, and it
// must check that its owner is present. Auth stores the new session in the cookies the server reads next.
export async function registerPasskey(name: string): Promise<boolean> {
  const supabase = await createLazyClient();
  const { error } = await supabase.auth.mfa.webauthn.register(
    { friendlyName: name },
    {
      hints: ["client-device"],
      authenticatorSelection: { authenticatorAttachment: "platform", residentKey: "preferred", userVerification: "required" },
    },
  );
  return !error;
}

export async function confirmPasskey(factorId: string): Promise<boolean> {
  const supabase = await createLazyClient();
  const { error } = await supabase.auth.mfa.webauthn.authenticate(
    { factorId },
    { hints: ["client-device"], userVerification: "required" } as RequestOverrides,
  );
  return !error;
}
