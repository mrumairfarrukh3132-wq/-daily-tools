# Firebase setup for Dogar POS

Use the existing Firebase project:

- Firebase project ID: `committee-plus`
- Existing project belongs to Committee Plus; do not change its existing app configuration, authentication providers, Firestore data, or security rules as part of POS setup.

## Important: separate Android app registration

Reusing the Firebase project does NOT mean reusing the Committee Plus Android app ID or package configuration.

Register a second Android app inside the existing `committee-plus` Firebase project for Dogar POS, with its own unique Android application ID (proposed: `com.dogarfoods.pos`). Download the POS-specific `google-services.json` and generate POS-specific Flutter Firebase options. Do not copy the Committee Plus `appId` into the POS app.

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

Firestore Spark usage limits apply across the entire Firebase project, so Committee Plus and POS share the same quota. Monitor reads, writes, storage, and authentication usage. Do not enable paid billing or Firebase Storage for this project unless the owner explicitly approves.

## Next implementation steps

1. Owner registers the separate POS Android app in Firebase Console.
2. Add POS-specific Firebase config files to the POS app.
3. Review current Firestore rules and create a tested combined ruleset preserving Committee Plus access.
4. Implement restaurant-scoped POS collections and role checks.
5. Test two or more devices, offline order queue, and printer routing.
