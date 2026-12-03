# Dogar POS

Reusable multi-restaurant POS for Android and web.

## Product requirements

- Red and white professional UI.
- Multi-device operation with live cloud sync and offline order queue.
- Roles: owner/admin, manager, cashier, order taker, kitchen.
- Order types: dine-in, takeaway, delivery, online.
- Each order stores the order taker identity and configurable hall/floor/table.
- Every kitchen KOT and customer receipt prints the full current item list, quantities, rates, notes, and order metadata.
- Two independent print profiles: Kitchen KOT and Customer Receipt.
- Printer transports: Bluetooth, Wi-Fi/LAN, and USB/OTG where supported by Android hardware and printer model.
- Restaurant profile is tenant-configurable: name, logo, address, phone, currency, tax, receipt text, menu, halls, tables, printer routing, users, and permissions.
- Reusable multi-tenant design: each restaurant's data is isolated by restaurant ID.

## Technical direction

- Flutter Android app, with responsive web admin/cashier interface planned.
- Firebase Authentication + Cloud Firestore on the free Spark tier for multi-device sync.
- Local SQLite/Drift queue for offline order creation and retry synchronization.
- ESC/POS printing adapter layer; actual printer models must be compatibility-tested before promising universal support.
- Android build via GitHub Actions.

## Important behavior

1. Confirming an order creates one canonical order record.
2. The system routes a KOT copy to the configured kitchen printer and an itemized customer receipt to the customer printer.
3. Both print layouts include order number, order type, hall/floor/table where applicable, and "Served By" order taker name.
4. Any order edit creates an updated order revision and kitchen update ticket; reprinted customer bills always show the complete current order.
5. Printer failure must not silently lose an order. Show print status and allow retry/reprint.
6. Restaurant settings are editable by authorized owner/admin users only.

## Build status

Project specification committed. Implementation and device/printer testing are pending; no APK is claimed ready.
