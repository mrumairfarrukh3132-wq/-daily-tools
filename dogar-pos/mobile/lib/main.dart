import 'management.dart';
import 'package:flutter/material.dart';
void main()=>runApp(const DogarApp());
const red=Color(0xFFC62828);
const halls=['Ground Floor','Basement Hall','Rooftop','Outdoor Seating'];
const menu=[('Chicken Sajji',1250.0),('Half Sajji',700.0),('Chicken Karahi',1800.0),('Mutton Karahi',3200.0),('Seekh Kabab',350.0),('Chicken Tikka',450.0),('Roghni Naan',80.0),('Cold Drink',100.0),('Raita',120.0)];
class PosOrder { PosOrder(this.no,this.type,this.hall,this.table,this.served,this.items,this.total); final int no; final String type,hall,table,served; final Map<String,int> items; final double total; }
class DogarApp extends StatelessWidget { const DogarApp({super.key}); @override Widget build(BuildContext c)=>MaterialApp(title:'Dogar Foods & Sajji POS',debugShowCheckedModeBanner:false,theme:ThemeData(useMaterial3:true,colorScheme:ColorScheme.fromSeed(seedColor:red,primary:red),scaffoldBackgroundColor:const Color(0xFFF7F7F8)),home:const Home());}
class Home extends StatefulWidget { const Home({super.key}); @override State<Home> createState()=>_HomeState(); }
class _HomeState extends State<Home> {
 final orders=<PosOrder>[]; int next=1001;
 void go(Widget p)=>Navigator.push(context,MaterialPageRoute(builder:(_)=>p));
 void save(PosOrder o)=>setState((){orders.insert(0,o);next++;});
 @override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:const Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('DOGAR FOODS & SAJJI',style:TextStyle(fontWeight:FontWeight.w900,fontSize:15)),Text('POINT OF SALE',style:TextStyle(fontSize:10,letterSpacing:1.5))]),),
 drawer:Drawer(child:ListView(children:[DrawerHeader(decoration:const BoxDecoration(color:red),child:const Text('DOGAR FOODS & SAJJI\nPOS CONTROL PANEL',style:TextStyle(color:Colors.white,fontWeight:FontWeight.bold,fontSize:18))),ListTile(leading:const Icon(Icons.add_shopping_cart),title:const Text('New Order'),onTap:(){Navigator.pop(c);go(NewOrder(no:next,onSave:save));}),ListTile(leading:const Icon(Icons.receipt),title:const Text('All Orders'),onTap:(){Navigator.pop(c);go(Orders(orders:orders));}),ListTile(leading:const Icon(Icons.soup_kitchen),title:const Text('Kitchen KOT'),onTap:(){Navigator.pop(c);go(Kitchen(orders:orders));}),ListTile(leading:const Icon(Icons.restaurant_menu),title:const Text('Menu & Prices'),onTap:(){Navigator.pop(c);go(const MenuManagementPage());}),ListTile(leading:const Icon(Icons.groups),title:const Text('Staff & Roles'),onTap:(){Navigator.pop(c);go(const StaffManagementPage());}),ListTile(leading:const Icon(Icons.analytics),title:const Text('Sales Reports'),onTap:(){Navigator.pop(c);go(ReportsPage(orderCount:orders.length,sales:orders.fold<double>(0,(s,o)=>s+o.total)));}),ListTile(leading:const Icon(Icons.settings),title:const Text('Restaurant Settings'),onTap:(){Navigator.pop(c);go(const RestaurantSettingsPage());})])),
 body:ListView(padding:const EdgeInsets.all(16),children:[
 Container(padding:const EdgeInsets.all(20),decoration:BoxDecoration(color:red,borderRadius:BorderRadius.circular(20)),child:const Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('WELCOME BACK',style:TextStyle(color:Colors.white70,letterSpacing:1.5)),SizedBox(height:8),Text('Restaurant Dashboard',style:TextStyle(color:Colors.white,fontSize:23,fontWeight:FontWeight.w900)),Text('Orders • Kitchen • Billing • Service',style:TextStyle(color:Colors.white70))])),
 const SizedBox(height:15),Row(children:[Expanded(child:stat('TODAY ORDERS','${orders.length}',Icons.receipt)),const SizedBox(width:10),Expanded(child:stat('TOTAL SALES','Rs ${orders.fold<double>(0,(s,o)=>s+o.total).toStringAsFixed(0)}',Icons.payments))]),
 const SizedBox(height:20),const Text('QUICK ACTIONS',style:TextStyle(fontWeight:FontWeight.w900,letterSpacing:1)),const SizedBox(height:10),
 GridView.count(shrinkWrap:true,physics:const NeverScrollableScrollPhysics(),crossAxisCount:2,crossAxisSpacing:12,mainAxisSpacing:12,childAspectRatio:1.45,children:[
 tile(Icons.add_shopping_cart,'New Order','Create full bill',()=>go(NewOrder(no:next,onSave:save))),
 tile(Icons.receipt_long,'Orders','Saved orders',()=>go(Orders(orders:orders))),
 tile(Icons.soup_kitchen,'Kitchen KOT','Kitchen tickets',()=>go(Kitchen(orders:orders))),
 tile(Icons.table_restaurant,'Halls & Tables','Floor / table list',()=>go(const Halls())),
 ]),
 const SizedBox(height:18),const Text('MANAGEMENT',style:TextStyle(fontWeight:FontWeight.w900)),Card(child:ListTile(leading:const Icon(Icons.restaurant_menu,color:red),title:const Text('Menu & Prices'),subtitle:const Text('Manage menu items and prices'),onTap:()=>go(const MenuManagementPage()))),Card(child:ListTile(leading:const Icon(Icons.groups,color:red),title:const Text('Staff & Roles'),subtitle:const Text('Manage staff role list'),onTap:()=>go(const StaffManagementPage()))),Card(child:ListTile(leading:const Icon(Icons.analytics,color:red),title:const Text('Sales Reports'),subtitle:const Text('Current device sales totals'),onTap:()=>go(ReportsPage(orderCount:orders.length,sales:orders.fold<double>(0,(s,o)=>s+o.total))))),Card(child:ListTile(leading:const Icon(Icons.settings,color:red),title:const Text('Restaurant Settings'),subtitle:const Text('Restaurant profile and tax'),onTap:()=>go(const RestaurantSettingsPage()))),const Card(child:ListTile(leading:Icon(Icons.print,color:red),title:Text('Printer Setup'),subtitle:Text('Bluetooth / Wi-Fi / LAN integration pending'))),const Card(child:ListTile(leading:Icon(Icons.cloud_sync,color:red),title:Text('Cloud Sync & Staff Login'),subtitle:Text('Firebase multi-device connection pending'))),
 ]));}
Widget stat(String a,String b,IconData i)=>Container(padding:const EdgeInsets.all(14),decoration:BoxDecoration(color:Colors.white,borderRadius:BorderRadius.circular(15),border:Border.all(color:Colors.black12)),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Icon(i,color:red),Text(b,style:const TextStyle(fontWeight:FontWeight.w900,fontSize:19)),Text(a,style:const TextStyle(fontSize:9,color:Colors.black54))]));
Widget tile(IconData i,String t,String s,VoidCallback f)=>Card(child:InkWell(onTap:f,borderRadius:BorderRadius.circular(16),child:Padding(padding:const EdgeInsets.all(15),child:Column(crossAxisAlignment:CrossAxisAlignment.start,mainAxisAlignment:MainAxisAlignment.center,children:[Icon(i,color:red,size:27),const Spacer(),Text(t,style:const TextStyle(fontWeight:FontWeight.w800)),Text(s,style:const TextStyle(fontSize:10,color:Colors.black54))]))));
class NewOrder extends StatefulWidget { const NewOrder({super.key,required this.no,required this.onSave}); final int no; final ValueChanged<PosOrder> onSave; @override State<NewOrder> createState()=>_NewOrderState();}
class _NewOrderState extends State<NewOrder>{
 String type='Dine-in',hall=halls[0],table='Table 1'; final served=TextEditingController(); final cart=<String,int>{};
 double get total=>cart.entries.fold(0,(s,e)=>s+menu.firstWhere((m)=>m.$1==e.key).$2*e.value);
 void qty(String n,int d)=>setState((){final v=(cart[n]??0)+d;if(v<=0){cart.remove(n);}else{cart[n]=v;}});
 @override void dispose(){served.dispose();super.dispose();}
 @override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:Text('New Order #${widget.no}')),body:ListView(padding:const EdgeInsets.all(14),children:[
 const Text('ORDER DETAILS',style:TextStyle(fontWeight:FontWeight.w900)),const SizedBox(height:9),
 DropdownButtonFormField(value:type,decoration:const InputDecoration(labelText:'Order Type',border:OutlineInputBorder()),items:['Dine-in','Takeaway','Delivery','Online'].map((x)=>DropdownMenuItem(value:x,child:Text(x))).toList(),onChanged:(v)=>setState(()=>type=v!)),
 if(type=='Dine-in')...[
 const SizedBox(height:9),DropdownButtonFormField(value:hall,decoration:const InputDecoration(labelText:'Hall / Floor',border:OutlineInputBorder()),items:halls.map((x)=>DropdownMenuItem(value:x,child:Text(x))).toList(),onChanged:(v)=>setState(()=>hall=v!)),
 const SizedBox(height:9),DropdownButtonFormField(value:table,decoration:const InputDecoration(labelText:'Table',border:OutlineInputBorder()),items:List.generate(20,(i)=>'Table ${i+1}').map((x)=>DropdownMenuItem(value:x,child:Text(x))).toList(),onChanged:(v)=>setState(()=>table=v!)),
 ],
 const SizedBox(height:9),TextField(controller:served,decoration:const InputDecoration(labelText:'Served By (Order Taker Name)',border:OutlineInputBorder(),prefixIcon:Icon(Icons.person))),
 const SizedBox(height:18),const Text('MENU ITEMS',style:TextStyle(fontWeight:FontWeight.w900)),
 ...menu.map((m)=>Card(child:ListTile(title:Text(m.$1,style:const TextStyle(fontWeight:FontWeight.bold)),subtitle:Text('Rs ${m.$2.toStringAsFixed(0)}'),trailing:Row(mainAxisSize:MainAxisSize.min,children:[IconButton(onPressed:()=>qty(m.$1,-1),icon:const Icon(Icons.remove_circle_outline)),Text('${cart[m.$1]??0}'),IconButton(onPressed:()=>qty(m.$1,1),icon:const Icon(Icons.add_circle,color:red))])))),
 Card(color:const Color(0xFFFFEEEE),child:Padding(padding:const EdgeInsets.all(14),child:Column(crossAxisAlignment:CrossAxisAlignment.stretch,children:[const Text('BILL SUMMARY',style:TextStyle(fontWeight:FontWeight.w900)),...cart.entries.map((e){final p=menu.firstWhere((m)=>m.$1==e.key).$2;return Row(children:[Expanded(child:Text('${e.key} × ${e.value}')),Text('Rs ${(p*e.value).toStringAsFixed(0)}')]);}),const Divider(),Text('GRAND TOTAL: Rs ${total.toStringAsFixed(0)}',style:const TextStyle(fontWeight:FontWeight.w900,fontSize:19,color:red))]))),
 const SizedBox(height:10),FilledButton.icon(onPressed:cart.isEmpty||served.text.trim().isEmpty?null:(){widget.onSave(PosOrder(widget.no,type,type=='Dine-in'?hall:'—',type=='Dine-in'?table:'—',served.text.trim(),Map.of(cart),total));Navigator.pop(c);},icon:const Icon(Icons.check),label:const Padding(padding:EdgeInsets.all(13),child:Text('SAVE ORDER & GENERATE BILL')))
 ]));}
class Orders extends StatelessWidget {
  const Orders({super.key, required this.orders});
  final List<PosOrder> orders;
  @override
  Widget build(BuildContext c) {
    return Scaffold(
      appBar: AppBar(title: const Text('All Orders')),
      body: orders.isEmpty
          ? const Center(child: Text('No orders yet.'))
          : ListView(
              children: orders.map((o) {
                return Card(
                  child: ListTile(
                    isThreeLine: true,
                    title: Text('#${o.no} • ${o.type} • Rs ${o.total.toStringAsFixed(0)}'),
                    subtitle: Text('Served By: ${o.served}\n${o.hall} / ${o.table}'),
                    trailing: const Icon(Icons.chevron_right),
                    onTap: () => Navigator.push(c, MaterialPageRoute(builder: (_) => Bill(o))),
                  ),
                );
              }).toList(),
            ),
    );
  }
}
class Bill extends StatelessWidget { const Bill(this.o,{super.key}); final PosOrder o; @override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:Text('Customer Bill #${o.no}'),actions:[IconButton(onPressed:()=>ScaffoldMessenger.of(c).showSnackBar(const SnackBar(content:Text('Printer support is the next integration.'))),icon:const Icon(Icons.print))]),body:ListView(padding:const EdgeInsets.all(20),children:[const Center(child:Text('DOGAR FOODS & SAJJI',style:TextStyle(fontSize:20,fontWeight:FontWeight.w900))),const Center(child:Text('CUSTOMER RECEIPT')),const Divider(height:28),Text('Order: #${o.no}\nType: ${o.type}\nHall: ${o.hall}\nTable: ${o.table}\nServed By: ${o.served}'),const Divider(),...o.items.entries.map((e){final p=menu.firstWhere((m)=>m.$1==e.key).$2;return Row(children:[Expanded(child:Text('${e.key} × ${e.value}')),Text('Rs ${(p*e.value).toStringAsFixed(0)}')]);}),const Divider(),Text('TOTAL: Rs ${o.total.toStringAsFixed(0)}',style:const TextStyle(fontSize:20,fontWeight:FontWeight.w900,color:red)),const SizedBox(height:20),const Center(child:Text('Thank you!'))]));}
class Kitchen extends StatelessWidget { const Kitchen({super.key,required this.orders}); final List<PosOrder> orders; @override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:const Text('Kitchen KOT Queue')),body:orders.isEmpty?const Center(child:Text('No kitchen tickets yet.')):ListView(children:orders.map((o)=>Card(child:Padding(padding:const EdgeInsets.all(14),child:Column(crossAxisAlignment:CrossAxisAlignment.start,children:[Text('KOT #${o.no} • ${o.type}',style:const TextStyle(color:red,fontSize:18,fontWeight:FontWeight.w900)),Text('${o.hall} / ${o.table} • Served By: ${o.served}'),const Divider(),...o.items.entries.map((e)=>Text('${e.value} × ${e.key}',style:const TextStyle(fontSize:16,fontWeight:FontWeight.bold)))])))).toList()));}
class Halls extends StatelessWidget { const Halls({super.key}); @override Widget build(BuildContext c)=>Scaffold(appBar:AppBar(title:const Text('Halls & Tables')),body:ListView(children:halls.map((h)=>ListTile(leading:const Icon(Icons.table_restaurant,color:red),title:Text(h),subtitle:const Text('20 sample tables'))).toList()));}
