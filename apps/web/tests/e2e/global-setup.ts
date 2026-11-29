import { execute } from "./support/db";

// The local stack runs the billing functions with the null provider (BILLING_PROVIDER=null), so payments are set up for
// the specs; payments_available is false by default for a new environment, where the provider is not yet configured.
export default function globalSetup(): void {
  execute("update private.settings set value = 'true' where key = 'payments_available'");
}
