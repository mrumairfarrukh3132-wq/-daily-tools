# Dogar Foods & Sajji POS — Mobile Foundation

This folder contains the first Flutter source foundation for the Android POS app.

## Current status

- Flutter Material 3 app entry point
- Red and white visual theme
- Responsive dashboard layout with operations and management entry points
- Drawer navigation shell
- No live ordering, authentication, database, printer integration, or reports are implemented yet

## Local setup

1. Install Flutter SDK.
2. From this directory run `flutter pub get`.
3. Run `flutter run` on an Android device.

## Firebase integration (next step)

The POS uses the existing Firebase project `committee-plus`, but POS roles and collections must remain separate from Committee Plus. Do not replace existing Firestore rules wholesale. Add and review POS-only rules before deployment.

Android package: `com.dogarfoods.pos`

Do not commit `google-services.json`, API secrets, signing keys, or other credentials to a public repository.

## Planned implementation order

1. Firebase Auth and POS-specific staff roles
2. Restaurant profile, menu, halls, floors and tables
3. Order creation and live multi-device order sync
4. Full itemized customer receipts and kitchen KOTs (including Served By)
5. ESC/POS printer profiles and test/retry/reprint
6. Offline queue, reporting, audit logs and permissions


Build verification: GitHub Actions runs `flutter analyze lib` and builds a debug APK for testing.


Build verification: currency labels escape special characters; the Android CI workflow builds the debug APK on branch updates.
