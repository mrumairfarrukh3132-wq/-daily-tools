const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('public/index.html','utf8');
const source = fs.readFileSync('public/app.js','utf8');
new Function(source);
const dom = new JSDOM(html,{url:'https://daily-tools.test/',runScripts:'outside-only',pretendToBeVisual:true,beforeParse(w){w.alert=()=>{};w.confirm=()=>true;w.scrollTo=()=>{};w.matchMedia=()=>({matches:false,addListener(){},removeListener(){}});w.crypto.getRandomValues=(a)=>{for(let i=0;i<a.length;i++)a[i]=i+12;return a;}}});
const w=dom.window,d=w.document;
w.eval(source);
d.dispatchEvent(new w.Event('DOMContentLoaded'));
d.getElementById('startApp').click();
assert.ok(!d.querySelector('[data-tool="clock"]'),'Clock must not appear as a separate tool');
const hero=d.querySelector('.hero');
assert.ok(hero&&hero.querySelector('#homeClockFace'),'Analogue clock must be integrated into the main hero banner');
assert.ok(hero.querySelector('#homeClockHour')&&hero.querySelector('#homeClockMinute')&&hero.querySelector('#homeClockSecond'),'Hero analogue clock hands are missing');
assert.ok(['12','3','6','9'].every(n=>Array.from(hero.querySelectorAll('.clock-number')).some(el=>el.textContent.trim()===n)),'Hero analogue clock must show correctly placed 12, 3, 6 and 9 dial numbers');
d.getElementById('navAll').click();
const ids=['calc','percent','discount','tax','profit','tip','split','emi','compound','savings','age','datediff','adddays','time','unix','length','weight','temp','area','volume','speed','data','bmi','calories','pace','fuel','trip','words','case','reverse','clean','sort','password','random','roman','base','aspect','color','grade','gpa','markup','commission','breakEven','hourly','overtime','average','duplicate','countdown','percentagechange','round'];
assert.equal(d.querySelectorAll('[data-tool]').length,50,'Home must show all 50 tools');
const vals={a:'10',b:'20',c:'3'};
for(const id of ids){
 const card=d.querySelector('[data-tool="'+id+'"]');assert.ok(card,'Missing tool card '+id);card.click();
 const panel=d.getElementById('toolDialog');assert.ok(panel.classList.contains('mini-app-screen'),'Tool did not open as a full-screen mini app: '+id);assert.equal(panel.getAttribute('data-tool-id'),id,'Wrong mini-app identity '+id);assert.ok(panel.querySelector('#toolClose'),'Missing mini-app back control '+id);
 
 if(id==='calc'){
  assert.ok(panel.querySelector('.calc-keypad'),'Calculator must have its own keypad');
  ['7','+','3','='].forEach(k=>panel.querySelector('[data-key="'+k+'"]').click());
  assert.equal(panel.querySelector('#calcValue').textContent,'10','Calculator keypad calculation failed');
 }else if(id==='temp'){
  assert.ok(panel.querySelector('#tempC')&&panel.querySelector('#tempF')&&panel.querySelector('#tempK'),'Temperature mini-app needs three scales');
  panel.querySelector('#tempC').value='100';
  panel.querySelector('#tempC').dispatchEvent(new w.Event('input',{bubbles:true}));
  assert.equal(panel.querySelector('#tempF').value,'212','Fahrenheit conversion failed');
  assert.equal(panel.querySelector('#tempK').value,'373.15','Kelvin conversion failed');
 }else{
 assert.ok(panel.querySelector('#runTool'),'Missing calculate button '+id);
 panel.querySelectorAll('input,textarea,select').forEach(el=>{
  const key=el.id.replace('f_','');
  if(el.type==='date')el.value=id==='datediff'&&key==='b'?'2020-01-03':id==='countdown'?'2030-01-01':'2000-01-01';
  else if(el.type==='time')el.value=key==='a'?'09:00':'10:30';
  else if(el.type==='color')el.value='#1677ff';
  else if(el.tagName==='SELECT')el.selectedIndex=0;
  else if(el.tagName==='TEXTAREA')el.value=id==='words'?'Daily tools are useful':id==='reverse'?'hello':id==='clean'?'  hello   daily   tools  ':id==='sort'?'zebra\napple\nbanana':id==='duplicate'?'apple\nbanana\napple':'12, 18, 20, 25';
  else if(el.type==='text')el.value=id==='calc'?'2+3':id==='gpa'?'3, 3.5, 4':'100';
  else if(key==='expr')el.value='2+3';
  else if(id==='grade')el.value=key==='a'?'80':'100';
  else if(id==='breakEven')el.value=key==='a'?'1000':key==='b'?'20':'10';
  else if(id==='aspect')el.value=key==='a'?'1920':key==='b'?'1080':'1280';
  else if(id==='calories')el.value=key==='a'?'70':key==='b'?'175':'30';
  else if(id==='bmi')el.value=key==='a'?'70':'175';
  else if(id==='fuel')el.value=key==='a'?'100':'5';
  else if(id==='trip')el.value=key==='a'?'100':key==='b'?'10':'250';
  else if(id==='tip')el.value=key==='a'?'100':'10';
  else if(id==='emi')el.value=key==='a'?'10000':key==='b'?'5':'24';
  else if(id==='random')el.value=key==='a'?'1':'10';
  else if(id==='password')el.value='16';
  else if(id==='roman')el.value='14';
  else if(id==='percentagechange')el.value=key==='a'?'100':'120';
  else if(id==='round')el.value=key==='a'?'1.2345':'2';
  else if(id==='pace')el.value=key==='a'?'5':'30';
  else if(id==='gpa')el.value='3, 3.5, 4';
  else if(id==='hourly')el.value=key==='a'?'50000':key==='b'?'8':'26';
  else if(id==='overtime')el.value=key==='a'?'200':key==='b'?'5':'1.5';
  else if(id==='commission')el.value=key==='a'?'1000':'5';
  else if(id==='markup')el.value=key==='a'?'100':'20';
  else if(id==='average')el.value='12, 18, 20, 25';
  else if(id==='unix')el.value='1700000000';
  else if(id==='adddays')el.value=key==='a'?'2020-01-01':'10';
  else if(id==='datediff')el.value=key==='a'?'2020-01-01':'2020-01-03';
  else if(id==='savings')el.value=key==='a'?'1200':'100';
  else if(id==='split')el.value=key==='a'?'100':'2';
  else if(id==='compound')el.value=key==='a'?'1000':key==='b'?'5':'2';
  else if(id==='discount'||id==='tax'||id==='profit')el.value=key==='a'?'100':'20';
  else if(id==='percent')el.value=key==='a'?'100':'2';
  else if(id==='time')el.value=key==='a'?'09:00':'10:30';
  else el.value=key==='a'?'100':key==='b'?'2':'3';
 });
 panel.querySelector('#runTool').click();
 const res=panel.querySelector('#toolResult');
 assert.ok(res&&!res.hidden,'No result for '+id);
 assert.ok(panel.querySelector('#resultValue').textContent.trim().length>0,'Empty result for '+id);
 const output=panel.querySelector('#resultValue').textContent.trim();
 assert.ok(!/Enter valid|Choose |must not|Invalid|Cannot |positive values|Check your|Marks must|Selling price must|Old value cannot/i.test(output),'Tool rejected valid smoke-test inputs for '+id+': '+output);

 } d.querySelector('#toolClose').click();
}
assert.equal(d.querySelectorAll('[data-tool]').length,50);
// Verify every Explore category button filters to its own tools.
d.getElementById('navHome').click();
const categoryIds={
 'Calculators':['calc','percent','discount','tax','profit','tip','split','emi','compound','savings','percentagechange'],
 'Date & Time':['age','datediff','adddays','time','unix','countdown'],
 'Converters':['length','weight','temp','area','volume','speed','data'],
 'Health & Fitness':['bmi','calories','pace'],
 'Travel':['fuel','trip'],
 'Text Tools':['words','case','reverse','clean','sort','password','duplicate'],
 'Everyday':['random','roman','base','aspect','color'],
 'Education':['grade','gpa'],
 'Business':['markup','commission','breakEven','hourly','overtime'],
 'Mathematics':['average','round']
};
for(const [category,expected] of Object.entries(categoryIds)){
 d.getElementById('navHome').click();
 const chip=Array.from(d.querySelectorAll('.category-chips [data-cat]')).find(el=>el.dataset.cat===category);
 assert.ok(chip,'Missing home category button: '+category);
 chip.click();
 const shown=Array.from(d.querySelectorAll('#mainContent [data-tool]')).map(el=>el.dataset.tool);
 assert.deepEqual(shown,expected,'Category button did not filter correctly: '+category);
 assert.ok(d.querySelector('.category-chips [data-cat="'+category+'"]').classList.contains('active'),'Selected home category chip must be highlighted: '+category);
 assert.equal(d.querySelectorAll('.category-chips [data-cat]').length,11,'All home category chips must remain visible after selection: '+category);
}
d.getElementById('navCategories').click();
const exploreTile=d.querySelector('.category-tile[data-cat="Converters"]');
assert.ok(exploreTile,'Explore Categories page is missing the Converters tile');
exploreTile.click();
assert.deepEqual(Array.from(d.querySelectorAll('#mainContent [data-tool]')).map(el=>el.dataset.tool),categoryIds['Converters'],'Explore Categories tile did not filter converter tools');
assert.ok(d.getElementById('navCategories').classList.contains('active'),'Selecting a category must keep the Explore categories page active');
assert.ok(d.querySelector('.category-tile[data-cat="Converters"]').classList.contains('active'),'Selected category button must be highlighted');
assert.equal(d.querySelectorAll('.category-tile').length,10,'All category buttons must remain visible after selection');
d.getElementById('searchInput').value='BMI';
d.getElementById('searchInput').dispatchEvent(new w.Event('input',{bubbles:true}));
assert.ok(Array.from(d.querySelectorAll('#mainContent [data-tool]')).some(el=>el.dataset.tool==='bmi'),'Search should search across all categories after a category selection');
assert.ok(html.includes('.dialog.mini-app-screen{width:100%'),'Full-screen workspace CSS must force the tool dialog to full viewport');
console.log('PASS: home box has a live analogue/digital clock; no separate clock tool; all 50 tools open in full-screen mini-app workspace and return results.');
dom.window.close();