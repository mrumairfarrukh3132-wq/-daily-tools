import 'package:flutter/material.dart';

const posRed = Color(0xFFC62828);

class MenuManagementPage extends StatefulWidget {
  const MenuManagementPage({super.key});
  @override State<MenuManagementPage> createState() => _MenuManagementPageState();
}
class _MenuManagementPageState extends State<MenuManagementPage> {
  final items = <Map<String, dynamic>>[
    {'name':'Chicken Sajji','price':1250.0,'category':'Sajji','active':true},
    {'name':'Half Sajji','price':700.0,'category':'Sajji','active':true},
    {'name':'Chicken Karahi','price':1800.0,'category':'Karahi','active':true},
    {'name':'Mutton Karahi','price':3200.0,'category':'Karahi','active':true},
    {'name':'Seekh Kabab','price':350.0,'category':'BBQ','active':true},
    {'name':'Chicken Tikka','price':450.0,'category':'BBQ','active':true},
    {'name':'Roghni Naan','price':80.0,'category':'Bread','active':true},
  ];
  void edit([int? index]) {
    final item = index == null ? null : items[index];
    final name = TextEditingController(text: item?['name'] ?? '');
    final price = TextEditingController(text: item?['price']?.toString() ?? '');
    final category = TextEditingController(text: item?['category'] ?? '');
    showDialog(context: context, builder: (d) => AlertDialog(
      title: Text(item == null ? 'Add menu item' : 'Edit menu item'),
      content: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(controller:name, decoration:const InputDecoration(labelText:'Item name')),
        TextField(controller:price, keyboardType:const TextInputType.numberWithOptions(decimal:true), decoration:const InputDecoration(labelText:'Price (Rs)')),
        TextField(controller:category, decoration:const InputDecoration(labelText:'Category')),
      ]),
      actions: [
        TextButton(onPressed:()=>Navigator.pop(d), child:const Text('Cancel')),
        FilledButton(onPressed:(){
          final p=double.tryParse(price.text.trim());
          if(name.text.trim().isEmpty || p==null || p<0 || category.text.trim().isEmpty) return;
          setState(() {
            final value={'name':name.text.trim(),'price':p,'category':category.text.trim(),'active':true};
            if(index==null){items.add(value);}else{items[index]=value;}
          });
          Navigator.pop(d);
        }, child:const Text('Save')),
      ],
    ));
  }
  @override Widget build(BuildContext context)=>Scaffold(
    appBar:AppBar(title:const Text('Menu & Prices'),actions:[IconButton(onPressed:()=>edit(),icon:const Icon(Icons.add))]),
    floatingActionButton:FloatingActionButton.extended(onPressed:()=>edit(),backgroundColor:posRed,foregroundColor:Colors.white,icon:const Icon(Icons.add),label:const Text('Add Item')),
    body:ListView(children:items.asMap().entries.map((e){
      final x=e.value;
      return Card(child:ListTile(title:Text(x['name'],style:const TextStyle(fontWeight:FontWeight.bold)),subtitle:Text('${x['category']} • Rs ${(x['price'] as double).toStringAsFixed(0)}'),leading:const Icon(Icons.restaurant_menu,color:posRed),trailing:PopupMenuButton<String>(onSelected:(v){if(v=='edit')edit(e.key);if(v=='delete')setState(()=>items.removeAt(e.key));},itemBuilder:(_)=>const [PopupMenuItem(value:'edit',child:Text('Edit')),PopupMenuItem(value:'delete',child:Text('Delete'))])));
    }).toList()),
  );
}

class StaffManagementPage extends StatefulWidget {
  const StaffManagementPage({super.key});
  @override
  State<StaffManagementPage> createState() => _StaffManagementPageState();
}
class _StaffManagementPageState extends State<StaffManagementPage> {
  final staff = <Map<String, String>>[
    {'name':'Owner','role':'Owner','email':'umairfarrukh3132@gmail.com'},
    {'name':'Manager','role':'Manager','email':'manager@example.com'},
    {'name':'Cashier','role':'Cashier','email':'cashier@example.com'},
    {'name':'Kitchen','role':'Kitchen','email':'kitchen@example.com'},
  ];
  void addStaff() {
    final name = TextEditingController();
    final email = TextEditingController();
    String role = 'Order Taker';
    showDialog(context: context, builder: (d) => StatefulBuilder(builder: (d, setD) => AlertDialog(
      title: const Text('Add staff member'),
      content: Column(mainAxisSize: MainAxisSize.min, children: [
        TextField(controller: name, decoration: const InputDecoration(labelText: 'Full name')),
        TextField(controller: email, decoration: const InputDecoration(labelText: 'Email')),
        DropdownButtonFormField<String>(
          initialValue: role,
          items: ['Manager','Cashier','Order Taker','Kitchen'].map((r) => DropdownMenuItem<String>(value:r, child:Text(r))).toList(),
          onChanged: (v) => setD(() => role = v ?? role),
        ),
      ]),
      actions: [
        TextButton(onPressed: () => Navigator.pop(d), child: const Text('Cancel')),
        FilledButton(onPressed: () {
          if (name.text.trim().isEmpty || !email.text.contains('@')) return;
          setState(() => staff.add({'name':name.text.trim(),'email':email.text.trim(),'role':role}));
          Navigator.pop(d);
        }, child: const Text('Add')),
      ],
    )));
  }
  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Staff & Roles'), actions: [IconButton(onPressed:addStaff, icon:const Icon(Icons.person_add))]),
      floatingActionButton: FloatingActionButton.extended(onPressed:addStaff, backgroundColor:posRed, foregroundColor:Colors.white, icon:const Icon(Icons.person_add), label:const Text('Add Staff')),
      body: ListView(
        children: staff.map((s) {
          final role = s['role'] ?? '';
          return Card(child: ListTile(
            leading: CircleAvatar(backgroundColor:posRed, child:Text((s['name'] ?? '?')[0].toUpperCase(), style:const TextStyle(color:Colors.white))),
            title: Text(s['name'] ?? ''),
            subtitle: Text('${s['email']}\nRole: $role'),
            isThreeLine: true,
            trailing: role == 'Owner' ? const Icon(Icons.verified, color:posRed) : PopupMenuButton<String>(
              onSelected: (v) {
                if (v == 'remove') setState(() => staff.remove(s));
                if (v.startsWith('role:')) setState(() => s['role'] = v.substring(5));
              },
              itemBuilder: (_) => [
                ...['Manager','Cashier','Order Taker','Kitchen'].map((r) => PopupMenuItem<String>(value:'role:$r', child:Text('Set $r'))),
                const PopupMenuItem<String>(value:'remove', child:Text('Remove')),
              ],
            ),
          ));
        }).toList(),
      ),
    );
  }
}

class ReportsPage extends StatelessWidget {
  const ReportsPage({super.key, this.orderCount=0, this.sales=0});
  final int orderCount;
  final double sales;
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Sales Reports')),body:ListView(padding:const EdgeInsets.all(16),children:[
    _reportCard('Orders recorded',orderCount.toString(),Icons.receipt_long),
    _reportCard('Gross sales','Rs ${sales.toStringAsFixed(0)}',Icons.payments),
    _reportCard('Average order','Rs ${(orderCount==0?0:sales/orderCount).toStringAsFixed(0)}',Icons.analytics),
    const Card(child:ListTile(leading:Icon(Icons.info_outline,color:posRed),title:Text('Report range'),subtitle:Text('These totals cover the orders currently loaded on this device. Cloud-wide daily/monthly reports will be available after Firebase sync is connected.'))),
  ]));
}
Widget _reportCard(String title,String value,IconData icon)=>Card(child:ListTile(leading:Icon(icon,color:posRed,size:30),title:Text(title),trailing:Text(value,style:const TextStyle(fontWeight:FontWeight.w900,fontSize:18))));

class RestaurantSettingsPage extends StatefulWidget {
  const RestaurantSettingsPage({super.key});
  @override State<RestaurantSettingsPage> createState()=>_RestaurantSettingsPageState();
}
class _RestaurantSettingsPageState extends State<RestaurantSettingsPage> {
  final name=TextEditingController(text:'Dogar Foods & Sajji');
  final address=TextEditingController(text:'Lahore, Pakistan');
  final phone=TextEditingController();
  final tax=TextEditingController(text:'0');
  String currency='PKR — Pakistani Rupee (Rs)';
  final List<String> currencies = [
    'PKR — Pakistani Rupee (Rs)', 'USD — US Dollar (\$)', 'EUR — Euro (€)',
    'GBP — British Pound (£)', 'AED — UAE Dirham (د.إ)', 'SAR — Saudi Riyal (﷼)',
    'QAR — Qatari Riyal (ر.ق)', 'KWD — Kuwaiti Dinar (د.ك)', 'BHD — Bahraini Dinar (د.ب)',
    'OMR — Omani Rial (ر.ع.)', 'INR — Indian Rupee (₹)', 'BDT — Bangladeshi Taka (৳)',
    'CNY — Chinese Yuan (¥)', 'JPY — Japanese Yen (¥)', 'TRY — Turkish Lira (₺)',
    'CAD — Canadian Dollar (C\$)', 'AUD — Australian Dollar (A\$)', 'NZD — New Zealand Dollar (NZ\$)',
    'CHF — Swiss Franc (CHF)', 'SGD — Singapore Dollar (S\$)', 'MYR — Malaysian Ringgit (RM)',
    'IDR — Indonesian Rupiah (Rp)', 'THB — Thai Baht (฿)', 'LKR — Sri Lankan Rupee (රු)',
    'NPR — Nepalese Rupee (रु)', 'AFN — Afghan Afghani (؋)', 'IRR — Iranian Rial (﷼)',
    'RUB — Russian Ruble (₽)', 'UAH — Ukrainian Hryvnia (₴)', 'ZAR — South African Rand (R)',
    'NGN — Nigerian Naira (₦)', 'KES — Kenyan Shilling (KSh)', 'EGP — Egyptian Pound (E£)',
    'MAD — Moroccan Dirham (د.م.)', 'BRL — Brazilian Real (R\$)', 'MXN — Mexican Peso (\$)',
    'ARS — Argentine Peso (\$)', 'KRW — South Korean Won (₩)', 'SEK — Swedish Krona (kr)',
    'NOK — Norwegian Krone (kr)', 'DKK — Danish Krone (kr)', 'PLN — Polish Zloty (zł)',
    'CZK — Czech Koruna (Kč)', 'HUF — Hungarian Forint (Ft)', 'ILS — Israeli Shekel (₪)',
  ];
  void addCurrency() {
    final controller = TextEditingController();
    showDialog(context: context, builder: (d) => AlertDialog(
      title: const Text('Add custom currency'),
      content: TextField(controller: controller, decoration: const InputDecoration(
        labelText: 'Currency name, code and symbol',
        hintText: 'e.g. BHD — Bahraini Dinar (د.ب)',
      )),
      actions: [
        TextButton(onPressed: () => Navigator.pop(d), child: const Text('Cancel')),
        FilledButton(onPressed: () {
          final value = controller.text.trim();
          if (value.isEmpty) return;
          setState(() { if (!currencies.contains(value)) currencies.add(value); currency = value; });
          Navigator.pop(d);
        }, child: const Text('Add')),
      ],
    ));
  }
  @override void dispose(){name.dispose();address.dispose();phone.dispose();tax.dispose();super.dispose();}
  @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Restaurant Settings')),body:ListView(padding:const EdgeInsets.all(16),children:[
    const Text('RESTAURANT PROFILE',style:TextStyle(fontWeight:FontWeight.w900)),
    const SizedBox(height:10),
    TextField(controller:name,decoration:const InputDecoration(labelText:'Restaurant name',border:OutlineInputBorder())),
    const SizedBox(height:10),TextField(controller:address,decoration:const InputDecoration(labelText:'Address',border:OutlineInputBorder())),
    const SizedBox(height:10),TextField(controller:phone,keyboardType:TextInputType.phone,decoration:const InputDecoration(labelText:'Phone / WhatsApp',border:OutlineInputBorder())),
    Row(children: [
      Expanded(child: DropdownButtonFormField<String>(
        initialValue: currency,
        isExpanded: true,
        decoration: const InputDecoration(labelText: 'Currency', border: OutlineInputBorder()),
        items: currencies.map((c) => DropdownMenuItem<String>(value: c, child: Text(c, overflow: TextOverflow.ellipsis))).toList(),
        onChanged: (String? value) { if (value != null) setState(() => currency = value); },
      )),
      const SizedBox(width: 8),
      IconButton.filled(onPressed: addCurrency, icon: const Icon(Icons.add), tooltip: 'Add currency'),
    ]),
    const SizedBox(height:10),TextField(controller:tax,keyboardType:const TextInputType.numberWithOptions(decimal:true),decoration:const InputDecoration(labelText:'Tax percentage',border:OutlineInputBorder())),
    const SizedBox(height:16),FilledButton.icon(onPressed:(){final t=double.tryParse(tax.text);if(name.text.trim().isEmpty||t==null||t<0||t>100){ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content:Text('Please check restaurant name and tax percentage.')));return;}ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content:Text('Settings changed on this screen. Permanent saving will be enabled with database setup.')));},icon:const Icon(Icons.save),label:const Text('Save Settings')),
    const Card(child:ListTile(leading:Icon(Icons.print,color:posRed),title:Text('Printer profiles'),subtitle:Text('Kitchen and customer printer routing is pending hardware integration.'))),
    const Card(child:ListTile(leading:Icon(Icons.cloud_sync,color:posRed),title:Text('Cloud database'),subtitle:Text('Connects after Firebase configuration and security rules are installed.'))),
  ]));
}
