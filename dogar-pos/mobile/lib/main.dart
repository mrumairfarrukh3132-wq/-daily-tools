import 'package:flutter/material.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const DogarPosApp());
}

class DogarPosApp extends StatelessWidget {
  const DogarPosApp({super.key});

  @override
  Widget build(BuildContext context) {
    const red = Color(0xFFC62828);
    return MaterialApp(
      title: 'Dogar Foods & Sajji POS',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: red,
          primary: red,
          surface: Colors.white,
        ),
        scaffoldBackgroundColor: const Color(0xFFF7F7F8),
        appBarTheme: const AppBarTheme(
          backgroundColor: Colors.white,
          foregroundColor: Color(0xFF202124),
          elevation: 0,
          centerTitle: false,
        ),
        cardTheme: CardThemeData(
          color: Colors.white,
          elevation: 0,
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(18),
            side: const BorderSide(color: Color(0xFFECEDEF)),
          ),
        ),
      ),
      home: const PosHomeScreen(),
    );
  }
}

class PosHomeScreen extends StatelessWidget {
  const PosHomeScreen({super.key});

  static const _red = Color(0xFFC62828);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        titleSpacing: 18,
        title: const Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              'DOGAR FOODS & SAJJI',
              style: TextStyle(fontSize: 15, fontWeight: FontWeight.w900, letterSpacing: .5),
            ),
            SizedBox(height: 2),
            Text(
              'POINT OF SALE',
              style: TextStyle(fontSize: 10, color: Colors.black54, letterSpacing: 1.4),
            ),
          ],
        ),
        actions: [
          IconButton(
            tooltip: 'Notifications',
            onPressed: () => _showMessage(context, 'Notifications module is not connected yet.'),
            icon: const Icon(Icons.notifications_none_rounded),
          ),
          const SizedBox(width: 6),
        ],
        bottom: const PreferredSize(
          preferredSize: Size.fromHeight(1),
          child: Divider(height: 1, color: Color(0xFFECEDEF)),
        ),
      ),
      drawer: const _PosDrawer(),
      body: SafeArea(
        child: ListView(
          padding: const EdgeInsets.fromLTRB(16, 18, 16, 28),
          children: [
            Container(
              padding: const EdgeInsets.all(18),
              decoration: BoxDecoration(
                color: _red,
                borderRadius: BorderRadius.circular(22),
              ),
              child: const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('WELCOME BACK', style: TextStyle(color: Colors.white70, fontSize: 11, letterSpacing: 1.5, fontWeight: FontWeight.w700)),
                  SizedBox(height: 7),
                  Text('Restaurant Dashboard', style: TextStyle(color: Colors.white, fontSize: 22, fontWeight: FontWeight.w800)),
                  SizedBox(height: 5),
                  Text('Manage orders, kitchen, billing and service from one place.', style: TextStyle(color: Colors.white, height: 1.4, fontSize: 13)),
                ],
              ),
            ),
            const SizedBox(height: 22),
            const _SectionHeading(title: 'QUICK ACTIONS', subtitle: 'Daily restaurant operations'),
            const SizedBox(height: 12),
            GridView.count(
              crossAxisCount: 2,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              childAspectRatio: 1.42,
              children: [
                _ActionTile(icon: Icons.add_shopping_cart_rounded, title: 'New Order', detail: 'Dine-in / Takeaway', onTap: () => _showMessage(context, 'Order entry module is next in development.')),
                _ActionTile(icon: Icons.receipt_long_rounded, title: 'Orders', detail: 'View order queue', onTap: () => _showMessage(context, 'Live order queue is next in development.')),
                _ActionTile(icon: Icons.soup_kitchen_rounded, title: 'Kitchen', detail: 'Kitchen tickets', onTap: () => _showMessage(context, 'Kitchen display and KOT routing are next in development.')),
                _ActionTile(icon: Icons.table_restaurant_rounded, title: 'Tables & Halls', detail: 'Floor management', onTap: () => _showMessage(context, 'Editable halls, floors and tables are next in development.')),
              ],
            ),
            const SizedBox(height: 22),
            const _SectionHeading(title: 'MANAGEMENT', subtitle: 'Configure and monitor your restaurant'),
            const SizedBox(height: 12),
            _ManagementTile(icon: Icons.restaurant_menu_rounded, title: 'Menu & Categories', subtitle: 'Items, prices and availability', onTap: () => _showMessage(context, 'Menu management is not connected yet.')),
            _ManagementTile(icon: Icons.print_rounded, title: 'Printer Settings', subtitle: 'Kitchen KOT and customer receipt printers', onTap: () => _showMessage(context, 'Printer profiles and test printing are not connected yet.')),
            _ManagementTile(icon: Icons.bar_chart_rounded, title: 'Reports', subtitle: 'Sales, payments and order reports', onTap: () => _showMessage(context, 'Reports are not connected yet.')),
            _ManagementTile(icon: Icons.settings_rounded, title: 'Restaurant Settings', subtitle: 'Restaurant profile, staff and permissions', onTap: () => _showMessage(context, 'Restaurant settings are not connected yet.')),
            const SizedBox(height: 16),
            const Center(
              child: Text('FOUNDATION BUILD • 0.1.0', style: TextStyle(color: Colors.black38, fontSize: 10, letterSpacing: 1.1, fontWeight: FontWeight.w700)),
            ),
          ],
        ),
      ),
    );
  }
}

class _PosDrawer extends StatelessWidget {
  const _PosDrawer();

  @override
  Widget build(BuildContext context) {
    return Drawer(
      backgroundColor: Colors.white,
      child: SafeArea(
        child: Column(
          children: [
            Container(
              width: double.infinity,
              padding: const EdgeInsets.fromLTRB(20, 26, 20, 22),
              color: const Color(0xFFC62828),
              child: const Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Icon(Icons.restaurant_rounded, color: Colors.white, size: 34),
                  SizedBox(height: 12),
                  Text('DOGAR FOODS & SAJJI', style: TextStyle(color: Colors.white, fontWeight: FontWeight.w900, fontSize: 16)),
                  Text('POS CONTROL PANEL', style: TextStyle(color: Colors.white70, fontSize: 10, letterSpacing: 1.3)),
                ],
              ),
            ),
            _DrawerItem(icon: Icons.dashboard_rounded, title: 'Dashboard'),
            _DrawerItem(icon: Icons.point_of_sale_rounded, title: 'New Order'),
            _DrawerItem(icon: Icons.receipt_long_rounded, title: 'All Orders'),
            _DrawerItem(icon: Icons.people_alt_rounded, title: 'Staff & Roles'),
            _DrawerItem(icon: Icons.settings_rounded, title: 'Settings'),
            const Spacer(),
            const Padding(
              padding: EdgeInsets.all(16),
              child: Text('Dogar POS • Foundation 0.1.0', style: TextStyle(color: Colors.black38, fontSize: 11)),
            ),
          ],
        ),
      ),
    );
  }
}

class _DrawerItem extends StatelessWidget {
  const _DrawerItem({required this.icon, required this.title});
  final IconData icon;
  final String title;

  @override
  Widget build(BuildContext context) => ListTile(
        leading: Icon(icon, color: const Color(0xFFC62828)),
        title: Text(title, style: const TextStyle(fontWeight: FontWeight.w600)),
        onTap: () {
          Navigator.pop(context);
          _showMessage(context, '$title module is not connected yet.');
        },
      );
}

class _SectionHeading extends StatelessWidget {
  const _SectionHeading({required this.title, required this.subtitle});
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(title, style: const TextStyle(fontWeight: FontWeight.w900, fontSize: 12, letterSpacing: 1.1, color: Color(0xFF333333))),
          const SizedBox(height: 3),
          Text(subtitle, style: const TextStyle(fontSize: 12, color: Colors.black54)),
        ],
      );
}

class _ActionTile extends StatelessWidget {
  const _ActionTile({required this.icon, required this.title, required this.detail, required this.onTap});
  final IconData icon;
  final String title;
  final String detail;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Material(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        child: InkWell(
          borderRadius: BorderRadius.circular(18),
          onTap: onTap,
          child: Container(
            padding: const EdgeInsets.all(15),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(18),
              border: Border.all(color: const Color(0xFFECEDEF)),
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Container(
                  padding: const EdgeInsets.all(9),
                  decoration: BoxDecoration(color: const Color(0xFFFFEEEE), borderRadius: BorderRadius.circular(12)),
                  child: Icon(icon, color: const Color(0xFFC62828), size: 22),
                ),
                const Spacer(),
                Text(title, style: const TextStyle(fontWeight: FontWeight.w800, fontSize: 14)),
                const SizedBox(height: 3),
                Text(detail, style: const TextStyle(fontSize: 10, color: Colors.black54), maxLines: 1, overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
        ),
      );
}

class _ManagementTile extends StatelessWidget {
  const _ManagementTile({required this.icon, required this.title, required this.subtitle, required this.onTap});
  final IconData icon;
  final String title;
  final String subtitle;
  final VoidCallback onTap;

  @override
  Widget build(BuildContext context) => Card(
        margin: const EdgeInsets.only(bottom: 9),
        child: ListTile(
          contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 5),
          leading: Container(
            padding: const EdgeInsets.all(10),
            decoration: BoxDecoration(color: const Color(0xFFFFEEEE), borderRadius: BorderRadius.circular(12)),
            child: Icon(icon, color: const Color(0xFFC62828)),
          ),
          title: Text(title, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 13)),
          subtitle: Text(subtitle, style: const TextStyle(fontSize: 11)),
          trailing: const Icon(Icons.chevron_right_rounded, color: Colors.black45),
          onTap: onTap,
        ),
      );
}

void _showMessage(BuildContext context, String message) {
  ScaffoldMessenger.of(context)
    ..hideCurrentSnackBar()
    ..showSnackBar(SnackBar(content: Text(message), behavior: SnackBarBehavior.floating));
}
