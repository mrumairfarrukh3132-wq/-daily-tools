# Firebase setup for Dogar POS

Use the existing Firebase project:

- Firebase project ID: `committee-plus`
- Firebase project number / sender ID: `554139632266`
- Dogar POS Android package name: `com.dogarfoods.pos`
- Dogar POS Android app ID: `1:554139632266:android:de6d14a929ba07f820e373`
- Committee Plus Android app ID (reference only; never use for POS): `1:554139632266:android:411c6078d18e749c20e373`

The POS app registration has been confirmed by the owner. The app-specific ID above came from the POS client entry in the downloaded `google-services.json`.

## Owner identity

- Initial POS owner sign-in email: `umairfarrukh3132@gmail.com` (same account used by Committee Plus).
- POS owner authorization must be explicitly checked in POS-specific security rules; do not assume that a Committee Plus profile document or role automatically grants POS access.
- Keep POS staff profiles in `posUsers/{uid}` so POS roles remain separate from Committee Plus roles.

## Important: separate Android app registration

Reusing the Firebase project does NOT mean reusing the Committee Plus Android app ID or package configuration. Dogar POS has its own Android package and app ID. Keep the POS-specific `google-services.json` separate from Committee Plus configuration. Generate POS-specific Flutter Firebase options from the POS client entry only.

Do not commit `google-services.json`, API keys, service-account files, or other credentials to a public repository. Firebase client API keys are not server secrets by themselves, but still avoid posting configuration unnecessarily; protect data with correct Firebase Security Rules and API restrictions where applicable.

## Data isolation

Use a separate top-level Firestore namespace for POS, for example:

- `posRestaurants/{restaurantId}`
- `posUsers/{uid}`
- `posOrders/{orderId}`
- `posMenuItems/{itemId}`
- `posTables/{tableId}`
- `posPrinterProfiles/{profileId}`
- `posAuditLogs/{logId}`

Every POS document must carry a `restaurantId` where relevant. Security rules must enforce authenticated membership and restaurant-level access. Never use permissive test rules in production. Do not modify existing Committee Plus rules without reviewing their current content and explicitly planning a safe combined ruleset.

## Free-tier caution

Firestore Spark usage limits apply across the entire Firebase project, so Committee Plus and POS share the same quota. Monitor reads, writes, and authentication usage. Do not enable paid billing or Firebase Storage unless the owner explicitly approves.

## Next implementation steps

1. POS Android registration confirmed.
2. Retrieve the POS-specific Firebase configuration locally; do not send it in chat or commit it to the repository.
3. Review current Firestore rules and create a tested combined ruleset preserving Committee Plus access.
4. Implement restaurant-scoped POS collections and role checks.
5. Test two or more devices, offline order queue, and printer routing.
