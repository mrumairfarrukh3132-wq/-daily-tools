const $=s=>document.querySelector(s);const data=[
['calc','Calculator','Calculators','🧮','Basic arithmetic'],['percent','Percentage calculator','Calculators','％','Find percentages'],['discount','Discount calculator','Calculators','🏷️','Sale price and savings'],['tax','Tax calculator','Calculators','🧾','Add tax'],['profit','Profit calculator','Calculators','📈','Profit and margin'],['tip','Tip calculator','Calculators','💵','Tip and total bill'],['split','Bill splitter','Calculators','👥','Split a bill'],['emi','Loan EMI calculator','Calculators','🏦','Monthly loan payment'],['compound','Compound interest','Calculators','💹','Interest growth'],['savings','Savings goal','Calculators','🎯','Monthly savings plan'],['age','Age calculator','Date & Time','🎂','Calculate your age'],['datediff','Date difference','Date & Time','📅','Days between dates'],['adddays','Add days to date','Date & Time','➕','Find a future date'],['time','Time duration','Date & Time','⏱️','Hours between times'],['unix','Unix timestamp','Date & Time','🕒','Convert timestamp'],['length','Length converter','Converters','📏','mm, cm, m, km, inch, ft'],['weight','Weight converter','Converters','⚖️','mg, g, kg, lb'],['temp','Temperature converter','Converters','🌡️','Celsius, Fahrenheit, Kelvin'],['area','Area converter','Converters','📐','Square units'],['volume','Volume converter','Converters','🧪','ml, litre, gallon'],['speed','Speed converter','Converters','🚀','km/h, mph, m/s'],['data','Data size converter','Converters','💾','B, KB, MB, GB, TB'],['bmi','BMI calculator','Health & Fitness','❤️','Body mass index'],['calories','Calorie estimator','Health & Fitness','🔥','Rough daily calorie estimate'],['pace','Running pace','Health & Fitness','🏃','Pace per kilometre'],['fuel','Fuel mileage','Travel','⛽','Distance per litre'],['trip','Trip fuel cost','Travel','🚗','Estimate trip cost'],['words','Word counter','Text Tools','📝','Words and characters'],['case','Text case converter','Text Tools','🔠','Upper, lower and title case'],['reverse','Reverse text','Text Tools','↔️','Reverse characters'],['clean','Clean extra spaces','Text Tools','🧹','Remove extra spaces'],['sort','Sort lines','Text Tools','↕️','Sort lines alphabetically'],['password','Password generator','Text Tools','🔐','Generate random password'],['random','Random number','Everyday','🎲','Random number range'],['roman','Roman numeral converter','Everyday','🏛️','Number to Roman numerals'],['base','Number base converter','Everyday','🔢','Binary, octal and hex'],['aspect','Aspect ratio calculator','Everyday','🖼️','Resize proportionally'],['color','Color picker','Everyday','🎨','HEX and RGB values'],['grade','Grade calculator','Education','🎓','Marks percentage'],['gpa','GPA average','Education','📚','Average grade points'],['markup','Markup calculator','Business','🏷️','Selling price and markup'],['commission','Sales commission','Business','💼','Commission from sales'],['breakEven','Break-even calculator','Business','⚖️','Units needed to cover costs'],['hourly','Salary to hourly rate','Business','⏰','Convert salary to hourly pay'],['overtime','Overtime pay','Business','🕒','Estimate overtime earnings'],['average','Mean & median','Mathematics','📊','Statistics from a number list'],['duplicate','Remove duplicate lines','Text Tools','🧽','Keep unique lines'],['countdown','Date countdown','Date & Time','⏳','Days until a chosen date'],['percentagechange','Percentage change','Calculators','↗️','Increase or decrease between values'],['round','Rounding calculator','Mathematics','🔢','Round to decimal places']];
const labels={en:['Your everyday <em>smart tools</em>','Simple, fast and useful tools — all in one place.','Categories','Search 40+ tools...'],ur:['آپ کے روزمرہ کے <em>اسمارٹ ٹولز</em>','سادہ، تیز اور مفید ٹولز — سب ایک جگہ۔','اقسام','ٹول تلاش کریں...'],es:['Tus <em>herramientas inteligentes</em>','Herramientas simples, rápidas y útiles en un solo lugar.','Categorías','Buscar herramientas...'],ar:['أدواتك الذكية <em>اليومية</em>','أدوات بسيطة وسريعة ومفيدة في مكان واحد.','الفئات','ابحث عن الأدوات...']};let lang=localStorage.getItem('dt-lang')||'en',cat='All',page='home',showAll=false;const icons={'Calculators':'🧮','Date & Time':'🗓️','Converters':'🔄','Health & Fitness':'💚','Travel':'🚗','Text Tools':'✍️','Everyday':'✨','Education':'🎓'};function setLanguage(){let l=labels[lang];document.documentElement.lang=lang;document.documentElement.dir=['ur','ar'].includes(lang)?'rtl':'ltr';$('#hero').innerHTML=l[0];$('#sub').textContent=l[1];$('#catTitle').textContent=lang==='ur'?'اقسام دریافت کریں':lang==='es'?'Explorar categorías':lang==='ar'?'استكشف الفئات':'Explore categories';$('#search').placeholder='⌕ '+l[3]}function render(){setLanguage();let cats=[...new Set(data.map(x=>x[2]))];$('#categoryCards').innerHTML=cats.map(c=>'<button class="category-card" data-open-cat="'+c+'"><span class="em">'+(icons[c]||'✦')+'</span><b>'+c+'</b></button>').join('');$('#drawerCategories').innerHTML=cats.map(c=>'<button data-cat="'+c+'" class="'+(cat===c?'selected':'')+'">'+(icons[c]||'✦')+' &nbsp; '+c+'</button>').join('');let q=$('#search').value.toLowerCase(),favIds=(()=>{try{return JSON.parse(localStorage.getItem('dt-favorites')||'[]')}catch{return[]}})(),filtered=data.filter(x=>(cat==='All'||x[2]===cat)&&(page!=='favorites'||favIds.includes(x[0]))&&(x.join(' ').toLowerCase().includes(q)));let list=(page==='home'&&!showAll&&!q&&cat==='All')?filtered.slice(0,8):filtered;$('#listTitle').textContent=page==='favorites'?'Your favorites':cat!=='All'?cat:(showAll||q?'All tools':'Popular tools');$('#showAll').classList.toggle('hide',page!=='home'||!!q||cat!=='All'||showAll);$('#count').textContent=list.length+' of '+filtered.length+' tools';$('#tools').innerHTML=list.length?list.map(x=>'<button class="tool" data-id="'+x[0]+'"><div class="ico">'+x[3]+'</div><strong>'+x[1]+'</strong><small>'+x[4]+'</small></button>').join(''):'<div class="empty-note">No tools found. Try another category or search.</div>';$('#homeCategories').classList.toggle('hide',page!=='home'||cat!=='All'||!!q);if(page==='account')showAccount();if(page==='settings')showSettings()}function showAccount(){$('#listTitle').textContent='Account & Backup';$('#count').textContent='';$('#tools').innerHTML='<div class="account-box"><h3>Keep your preferences safe</h3><p>Sign in with Google for cloud backup across phones. Secure cloud sync still needs account-service configuration before it can be activated.</p><button class="secondary" id="googleConnect">Continue with Google</button><p>Cloud backup is not connected yet. Export a backup file now and restore it on another device.</p><button class="secondary" id="exportBackup">Export backup file</button><label class="secondary" style="display:block;text-align:center;cursor:pointer">Restore backup<input id="importBackup" type="file" accept="application/json" style="display:none"></label></div>';const googleButton=$('#googleConnect');if(googleButton)googleButton.onclick=()=>alert('Google cloud backup is not active yet. Secure sign-in setup is required first.');}function showSettings(){
 const t=localStorage.getItem('dt-theme')||'dark';
 const words={
 en:{title:'Settings',language:'Language',languageHelp:'Choose your preferred app language.',appearance:'Appearance',appearanceHelp:'Choose how Daily Tools looks.',dark:'Dark',light:'Light',system:'System default',saved:'Your preferences are saved on this device.'},
 ur:{title:'ترتیبات',language:'زبان',languageHelp:'اپنی پسند کی زبان منتخب کریں۔',appearance:'ظاہری انداز',appearanceHelp:'ایپ کا رنگ منتخب کریں۔',dark:'ڈارک موڈ',light:'لائٹ موڈ',system:'سسٹم کے مطابق',saved:'آپ کی ترتیبات اسی ڈیوائس پر محفوظ ہیں۔'},
 ar:{title:'الإعدادات',language:'اللغة',languageHelp:'اختر لغة التطبيق المفضلة.',appearance:'المظهر',appearanceHelp:'اختر شكل التطبيق.',dark:'داكن',light:'فاتح',system:'حسب النظام',saved:'يتم حفظ تفضيلاتك على هذا الجهاز.'},
 es:{title:'Ajustes',language:'Idioma',languageHelp:'Elige el idioma de la aplicación.',appearance:'Apariencia',appearanceHelp:'Elige el aspecto de Daily Tools.',dark:'Oscuro',light:'Claro',system:'Predeterminado del sistema',saved:'Tus preferencias se guardan en este dispositivo.'}
 }[lang]||{title:'Settings',language:'Language',languageHelp:'Choose your preferred app language.',appearance:'Appearance',appearanceHelp:'Choose how Daily Tools looks.',dark:'Dark',light:'Light',system:'System default',saved:'Your preferences are saved on this device.'};
 $('#listTitle').textContent=words.title;$('#count').textContent='';
 $('#tools').innerHTML='<div class="account-box"><h3>'+words.language+'</h3><p>'+words.languageHelp+'</p><select id="settingsLang" class="select" style="width:100%"><option value="en">English</option><option value="ur">اردو</option><option value="es">Español</option><option value="ar">العربية</option></select><div style="height:20px"></div><h3>'+words.appearance+'</h3><p>'+words.appearanceHelp+'</p><div class="theme-choice" role="group" aria-label="Theme"><button type="button" data-theme-choice="dark">'+words.dark+'</button><button type="button" data-theme-choice="light">'+words.light+'</button><button type="button" data-theme-choice="system">'+words.system+'</button></div><p id="settingsSaved" class="muted">'+words.saved+'</p></div>';
 $('#settingsLang').value=lang;
 $('#settingsLang').onchange=e=>{lang=e.target.value;localStorage.setItem('dt-lang',lang);render()};
 const applyTheme=mode=>{localStorage.setItem('dt-theme',mode);const actual=mode==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):mode;document.documentElement.dataset.theme=actual;document.querySelectorAll('[data-theme-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.themeChoice===mode)));};
 document.querySelectorAll('[data-theme-choice]').forEach(b=>b.onclick=()=>applyTheme(b.dataset.themeChoice));
 applyTheme(t);
}function openPage(p){page=p;cat='All';showAll=p==='all';$('#search').value='';document.querySelectorAll('.drawer-item').forEach(b=>b.classList.toggle('selected',b.dataset.page===p));$('#drawerBack').classList.remove('show');render()}$('#startApp').onclick=()=>{lang=localStorage.getItem('dt-lang')||'en';localStorage.setItem('dt-lang',lang);$('#lang').value=lang;$('#intro').classList.add('hide');$('#appShell').style.display='block';render()};$('#menuOpen').onclick=()=>$('#drawerBack').classList.add('show');$('#menuClose').onclick=()=>$('#drawerBack').classList.remove('show');$('#drawerBack').onclick=e=>{if(e.target.id==='drawerBack')$('#drawerBack').classList.remove('show')};$('#drawerBack').querySelector('.drawer').onclick=e=>{let p=e.target.closest('[data-page]'),c=e.target.closest('[data-cat]');if(p)openPage(p.dataset.page);if(c){cat=c.dataset.cat;page='all';showAll=true;$('#drawerBack').classList.remove('show');render()}};$('#categoryCards').onclick=e=>{let b=e.target.closest('[data-open-cat]');if(b){cat=b.dataset.openCat;page='all';showAll=true;render()}};$('#showAll').onclick=()=>{showAll=true;page='all';render()};$('#tools').addEventListener('change',e=>{if(e.target.id==='importBackup'){let f=e.target.files[0];if(f){let r=new FileReader();r.onload=()=>{try{let b=JSON.parse(r.result);if(b.app!=='Daily Tools')throw 0;lang=b.language||'en';localStorage.setItem('dt-lang',lang);$('#lang').value=lang;render();alert('Backup preferences restored.')}catch{alert('This backup file is not valid.')}};r.readAsText(f)}}});$('#tools').onclick=e=>{let b=e.target.closest('[data-id]');if(b)open(b.dataset.id)};$('#search').oninput=render;$('#lang').onchange=e=>{lang=e.target.value;localStorage.setItem('dt-lang',lang);render()};$('#close').onclick=()=>$('#modal').classList.remove('show');function field(id,label,type='number',value=''){return '<div class="field"><label>'+label+'</label><input id="'+id+'" type="'+type+'" value="'+value+'" '+(type==='number'?'step="any"':'')+'></div>'}function form(s){return s+'<button class="primary" id="run">Calculate</button><div class="result" id="result" hidden></div>'}function v(id){return Number($('#'+id).value)}function out(s){let r=$('#result');r.hidden=false;r.innerHTML='<b>'+s+'</b>'}
function validateToolInput(id){
 const controls=[...$('#mbody').querySelectorAll('.workspace-panel input, .workspace-panel textarea')];
 for(const el of controls){
  if(!String(el.value??'').trim())return 'Please complete every field.';
  if(el.type==='number'&&!Number.isFinite(Number(el.value)))return 'Enter valid numbers in every field.';
  if((el.type==='date'||el.type==='time')&&!Number.isFinite(Date.parse(el.type==='date'?el.value:('1970-01-01T'+el.value))))return 'Choose a valid date or time.';
 }
 const positive=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>0);
 const nonnegative=(...xs)=>xs.every(x=>Number.isFinite(x)&&x>=0);
 const checks={
  split:()=>positive(v('b')),
  tip:()=>positive(v('c')),
  emi:()=>positive(v('a'),v('c'))&&nonnegative(v('b')),
  compound:()=>nonnegative(v('a'),v('c'))&&v('b')>-100,
  savings:()=>positive(v('a'),v('b')),
  bmi:()=>positive(v('a'),v('b')),
  calories:()=>positive(v('a'),v('b'),v('c')),
  pace:()=>positive(v('a'),v('b')),
  fuel:()=>positive(v('a'),v('b')),
  trip:()=>positive(v('a'),v('b'))&&nonnegative(v('c')),
  random:()=>Number.isInteger(v('a'))&&Number.isInteger(v('b'))&&v('a')<=v('b'),
  aspect:()=>positive(v('a'),v('b'),v('c')),
  grade:()=>positive(v('b'))&&nonnegative(v('a'))&&v('a')<=v('b'),
  breakEven:()=>nonnegative(v('a'))&&v('b')>v('c')&&nonnegative(v('c')),
  hourly:()=>positive(v('b'),v('c'))&&nonnegative(v('a')),
  overtime:()=>nonnegative(v('a'),v('b')),
  percentagechange:()=>v('a')!==0,
  round:()=>Number.isInteger(v('b'))&&v('b')>=0&&v('b')<=12,
  roman:()=>Number.isInteger(v('a'))&&v('a')>=1&&v('a')<=3999,
  unix:()=>Number.isFinite(v('a')),
  age:()=>Number.isFinite(new Date($('#a').value).getTime())&&new Date($('#a').value)<=new Date(),
  datediff:()=>Number.isFinite(new Date($('#a').value).getTime())&&Number.isFinite(new Date($('#b').value).getTime()),
  adddays:()=>Number.isFinite(new Date($('#a').value).getTime())&&Number.isFinite(v('b')),
  countdown:()=>Number.isFinite(new Date($('#a').value+'T00:00:00').getTime())
 };
 if(checks[id]&&!checks[id]())return 'Please check the values. Some fields must be positive or within the allowed range.';
 if(id==='gpa'){const a=$('#a').value.split(',').map(x=>x.trim());if(!a.length||a.some(x=>x===''||!Number.isFinite(Number(x))||Number(x)<0))return 'Enter valid non-negative grade points separated by commas.'}
 if(id==='average'){const a=$('#a').value.trim().split(/[,\\s]+/);if(!a.length||a.some(x=>x===''||!Number.isFinite(Number(x))))return 'Enter only valid numbers separated by commas or spaces.'}
 return '';
}function open(id){let x=data.find(a=>a[0]===id),body='',fn=()=>{},two=(a,b)=>form(field('a',a)+field('b',b));switch(id){case'calc':body=form(field('a','First number')+'<div class="field"><label>Operation</label><select id="op"><option>+</option><option>-</option><option>*</option><option>/</option></select></div>'+field('b','Second number'));fn=()=>out($('#op').value==='+'?v('a')+v('b'):$('#op').value==='-'?v('a')-v('b'):$('#op').value==='*'?v('a')*v('b'):v('b')?v('a')/v('b'):'Cannot divide by zero');break;case'percent':body=two('Percentage (%)','Of number');fn=()=>out(v('a')*v('b')/100);break;case'discount':case'tax':body=two('Amount','Rate (%)');fn=()=>{let n=v('a')*v('b')/100;out((id==='tax'?'Total: ':'After discount: ')+(id==='tax'?v('a')+n:v('a')-n).toFixed(2))};break;case'profit':body=two('Cost price','Selling price');fn=()=>out('Profit: '+(v('b')-v('a')).toFixed(2));break;case'tip':body=form(field('a','Bill')+field('b','Tip %')+field('c','People','number','1'));fn=()=>out('Each pays: '+(v('a')*(1+v('b')/100)/Math.max(1,v('c'))).toFixed(2));break;case'split':body=two('Total bill','People');fn=()=>out((v('a')/Math.max(1,v('b'))).toFixed(2)+' each');break;case'emi':body=form(field('a','Loan amount')+field('b','Annual interest %')+field('c','Months'));fn=()=>{let r=v('b')/1200,n=v('c'),p=v('a');out((r?p*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1):p/n).toFixed(2)+' / month')};break;case'compound':body=form(field('a','Principal')+field('b','Annual rate %')+field('c','Years'));fn=()=>out((v('a')*Math.pow(1+v('b')/100,v('c'))).toFixed(2));break;case'savings':body=two('Target amount','Monthly savings');fn=()=>out(Math.ceil(v('a')/Math.max(1,v('b')))+' months');break;case'age':body=form(field('a','Date of birth','date'));fn=()=>{let d=new Date($('#a').value),n=new Date();out(n.getFullYear()-d.getFullYear()-(n<new Date(n.getFullYear(),d.getMonth(),d.getDate())?1:0)+' years')};break;case'datediff':body=form(field('a','Start date','date')+field('b','End date','date'));fn=()=>out(Math.abs(Math.round((new Date($('#b').value)-new Date($('#a').value))/86400000))+' days');break;case'adddays':body=form(field('a','Date','date')+field('b','Days'));fn=()=>{let d=new Date($('#a').value);d.setDate(d.getDate()+v('b'));out(d.toLocaleDateString())};break;case'time':body=form(field('a','Start','time')+field('b','End','time'));fn=()=>{let [h,m]=$('#a').value.split(':').map(Number),[x,y]=$('#b').value.split(':').map(Number),n=x*60+y-h*60-m;if(n<0)n+=1440;out((n/60).toFixed(2)+' hours')};break;case'unix':body=form(field('a','Unix timestamp seconds'));fn=()=>out(new Date(v('a')*1000).toLocaleString());break;case'length':case'weight':case'temp':case'area':case'volume':case'speed':case'data':{let u={length:['mm','cm','m','km','inch','ft'],weight:['mg','g','kg','lb'],temp:['C','F','K'],area:['m²','ft²','acre'],volume:['ml','litre','US gallon'],speed:['m/s','km/h','mph'],data:['B','KB','MB','GB','TB']}[id],f={length:[.001,.01,1,1000,.0254,.3048],weight:[.000001,.001,1,.453592],area:[1,.092903,4046.856],volume:[.001,1,3.78541],speed:[1,1/3.6,0.44704],data:[1,1024,1048576,1073741824,1099511627776]}[id];body=form(field('a','Value')+'<div class="field"><label>From</label><select id="from">'+u.map((z,i)=>'<option value="'+i+'">'+z+'</option>').join('')+'</select></div><div class="field"><label>To</label><select id="to">'+u.map((z,i)=>'<option value="'+i+'"'+(i===1?' selected':'')+'>'+z+'</option>').join('')+'</select></div>');fn=()=>{let n=v('a');if(id==='temp'){let from=u[Number($('#from').value)],z=u[Number($('#to').value)],c=from==='C'?n:from==='F'?(n-32)*5/9:n-273.15;out((z==='C'?c:z==='F'?c*9/5+32:c+273.15).toFixed(2)+' °'+z)}else out((n*f[v('from')]/f[v('to')]).toPrecision(7)+' '+u[v('to')])};break}case'bmi':body=two('Weight kg','Height cm');fn=()=>out((v('a')/Math.pow(v('b')/100,2)).toFixed(1));break;case'calories':body=form(field('a','Weight kg')+field('b','Height cm')+field('c','Age'));fn=()=>out(Math.round(10*v('a')+6.25*v('b')-5*v('c')+5)+' kcal/day (rough estimate)');break;case'pace':case'fuel':case'trip':body=form(field('a',id==='pace'?'Distance km': 'Distance km')+field('b',id==='pace'?'Time minutes':id==='fuel'?'Fuel litres':'Mileage km/L')+(id==='trip'?field('c','Fuel price / litre'):''));fn=()=>out(id==='pace'?(v('b')/v('a')).toFixed(2)+' min/km':id==='fuel'?(v('a')/v('b')).toFixed(2)+' km/L':(v('a')/v('b')*v('c')).toFixed(2));break;case'words':case'case':case'reverse':case'clean':case'sort':body=form('<div class="field"><label>Text</label><textarea id="a" rows="5"></textarea></div>');fn=()=>{let s=$('#a').value;out(id==='words'?(s.trim()?s.trim().split(/\s+/).length:0)+' words · '+s.length+' characters':id==='case'?s.toUpperCase()+'<br>'+s.toLowerCase()+'<br>'+s.replace(/\b\w/g,c=>c.toUpperCase()):id==='reverse'?[...s].reverse().join(''):id==='clean'?s.replace(/\s+/g,' ').trim():s.split('\n').sort().join('<br>'))};break;case'password':body=form(field('a','Length','number','16'));fn=()=>{let s='',c='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';for(let i=0;i<Math.max(4,Math.min(64,v('a')));i++)s+=c[Math.floor(Math.random()*c.length)];out(s)};break;case'random':body=two('Minimum','Maximum');fn=()=>out(Math.floor(Math.random()*(v('b')-v('a')+1))+v('a'));break;case'roman':body=form(field('a','Number 1–3999'));fn=()=>{let n=v('a'),s='',ns=[1000,900,500,400,100,90,50,40,10,9,5,4,1],ss=['M','CM','D','CD','C','XC','L','XL','X','IX','V','IV','I'];if(n<1||n>3999)return out('Enter 1–3999');ns.forEach((z,i)=>{while(n>=z){s+=ss[i];n-=z}});out(s)};break;case'base':body=form(field('a','Decimal number')+'<div class="field"><label>Base</label><select id="b"><option value="2">Binary</option><option value="8">Octal</option><option value="16">Hexadecimal</option></select></div>');fn=()=>out(Math.trunc(v('a')).toString(Number($('#b').value)).toUpperCase());break;case'aspect':body=form(field('a','Original width')+field('b','Original height')+field('c','New width'));fn=()=>out('New height: '+(v('c')*v('b')/v('a')).toFixed(2));break;case'color':body=form('<div class="field"><label>Choose color</label><input id="a" type="color" value="#1677ff"></div>');fn=()=>{let h=$('#a').value;out(h+' · RGB '+h.match(/[a-f0-9]{2}/gi).map(z=>parseInt(z,16)).join(', '))};break;case'grade':body=two('Marks obtained','Total marks');fn=()=>out((v('a')/v('b')*100).toFixed(2)+'%');break;case'gpa':body=form(field('a','Grade points separated by commas','text'));fn=()=>{let a=$('#a').value.split(',').map(Number).filter(Number.isFinite);out(a.length?(a.reduce((x,y)=>x+y,0)/a.length).toFixed(2):'Enter comma-separated values')};break;
case'markup':body=two('Cost price','Markup (%)');fn=()=>{let p=v('a')*(1+v('b')/100);out('Selling price: '+p.toFixed(2)+' · Markup: '+(p-v('a')).toFixed(2))};break;
case'commission':body=two('Sales amount','Commission rate (%)');fn=()=>out('Commission: '+(v('a')*v('b')/100).toFixed(2));break;
case'breakEven':body=form(field('a','Fixed costs')+field('b','Selling price per unit')+field('c','Variable cost per unit'));fn=()=>{let m=v('b')-v('c');out(m<=0?'Selling price must exceed variable cost.':'Break-even units: '+Math.ceil(v('a')/m)+' · Contribution per unit: '+m.toFixed(2))};break;
case'hourly':body=form(field('a','Monthly salary')+field('b','Working hours per day','number','8')+field('c','Working days per month','number','26'));fn=()=>out(v('b')*v('c')>0?'Hourly rate: '+(v('a')/(v('b')*v('c'))).toFixed(2)+' · Daily pay: '+(v('a')/v('c')).toFixed(2):'Enter valid working hours and days');break;
case'overtime':body=two('Hourly pay rate','Overtime hours');fn=()=>out('Overtime pay (1.5×): '+(v('a')*1.5*v('b')).toFixed(2));break;
case'average':body=form('<div class="field"><label>Numbers separated by commas</label><textarea id="a" rows="4" placeholder="12, 18, 20, 25"></textarea></div>');fn=()=>{let a=$('#a').value.split(/[,\s]+/).map(Number).filter(Number.isFinite).sort((x,y)=>x-y);if(!a.length)return out('Enter a list of numbers');let mid=Math.floor(a.length/2),med=a.length%2?a[mid]:(a[mid-1]+a[mid])/2;out('Count: '+a.length+' · Mean: '+(a.reduce((x,y)=>x+y,0)/a.length).toFixed(4)+' · Median: '+med)};break;
case'duplicate':body=form('<div class="field"><label>Enter one item per line</label><textarea id="a" rows="6"></textarea></div>');fn=()=>{let a=$('#a').value.split('\n'),b=[...new Set(a)];out(b.join('<br>')+'<br><small>Removed '+(a.length-b.length)+' duplicate line(s).</small>')};break;
case'countdown':body=form(field('a','Target date','date'));fn=()=>{let d=new Date($('#a').value+'T00:00:00'),n=new Date();n.setHours(0,0,0,0);out(Number.isNaN(d.getTime())?'Choose a valid date':Math.abs(Math.round((d-n)/86400000))+' days '+(d>=n?'remaining':'since that date'))};break;
case'percentagechange':body=two('Original value','New value');fn=()=>out(v('a')===0?'Original value cannot be zero.':((v('b')-v('a'))/Math.abs(v('a'))*100).toFixed(2)+'% '+(v('b')>=v('a')?'increase':'decrease'));break;
case'round':body=two('Number','Decimal places');fn=()=>{let p=Math.max(0,Math.min(12,Math.trunc(v('b'))));out(Number(v('a').toFixed(p)).toString())};break;}$('#mtitle').textContent=x[1];$('#mbody').innerHTML='<p class="muted">'+x[4]+'</p>'+body;$('#modal').classList.add('show');$('#run').onclick=()=>{try{const issue=validateToolInput(id);if(issue){out(issue);return}fn()}catch(e){out('Please check your inputs')}}}render();

// Daily Tools v2 module: standalone scientific calculator workspace.
(function installScientificCalculator(){
  const style=document.createElement('style');
  style.textContent=`
  #modal.scientific-mode{padding:0;align-items:stretch;background:#050d20}
  #modal.scientific-mode .dialog{width:100%;max-width:none;height:100%;max-height:none;border:0;border-radius:0;padding:18px;overflow:auto;background:radial-gradient(ellipse at 90% 0,#153b75 0,transparent 38%),#08162f}
  .sci-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
  .sci-display{margin:18px 0;padding:18px;border:1px solid #31558a;border-radius:20px;background:#06112a}
  .sci-expression{width:100%;border:0;outline:0;background:transparent;color:#f5f8ff;text-align:right;font-size:27px;padding:10px 0}
  .sci-answer{text-align:right;font-size:30px;font-weight:800;color:#47e1ed;min-height:42px;overflow-wrap:anywhere}
  .sci-tools{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}
  .sci-tools button,.sci-key{border:1px solid #31517f;border-radius:13px;background:#10264d;color:#eaf2ff;padding:12px;font-weight:650}
  .sci-tools button{flex:1;min-width:75px}
  .sci-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
  .sci-key{min-height:54px;font-size:16px}
  .sci-key.fn{background:#142f59;color:#8cecf4}.sci-key.op{background:#173c6b}.sci-key.equal{background:linear-gradient(110deg,#0876ff,#10bcd9);border:0;color:white}
  .sci-history{margin-top:18px;border:1px solid #294875;border-radius:16px;padding:14px;background:#0b1d3d}
  .sci-history-row{display:flex;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid #233d65;color:#dce8fa}
  .sci-history-row:last-child{border:0}
  @media(min-width:760px){.sci-grid{grid-template-columns:repeat(5,minmax(70px,1fr));max-width:760px;margin:auto}.sci-display{max-width:760px;margin:22px auto}.sci-tools,.sci-history{max-width:760px;margin:14px auto}.sci-key{min-height:62px}}
  `;
  document.head.appendChild(style);
  const $id=id=>document.getElementById(id);
  const readHistory=()=>{try{return JSON.parse(localStorage.getItem('dt-calc-history')||'[]')}catch{return[]}};
  let degree=true,memory=0;
  function safeCalculate(raw){
    let e=raw.replace(/×/g,'*').replace(/÷/g,'/').replace(/π/g,'PI').replace(/√/g,'sqrt');
    e=e.replace(/\b(sin|cos|tan|asin|acos|atan)\(/g,'$1(');
    const names=['sin','cos','tan','asin','acos','atan','sqrt','cbrt','log','ln','abs','floor','ceil','round','exp','PI','E'];
    const allowed=/^[0-9+\-*/%().,\sA-Za-z_]+$/;
    if(!allowed.test(e))throw Error('Invalid characters');
    e=e.replace(/\b(PI|E|sin|cos|tan|asin|acos|atan|sqrt|cbrt|log|ln|abs|floor|ceil|round|exp)\b/g,n=>{
      if(!names.includes(n))throw Error('Unknown function');
      return n==='PI'?'Math.PI':n==='E'?'Math.E':n==='ln'?'Math.log':n==='log'?'Math.log10':'Math.'+n;
    });
    if(/[A-Za-z_]/.test(e.replace(/Math\.(sin|cos|tan|asin|acos|atan|sqrt|cbrt|log|log10|abs|floor|ceil|round|exp|PI|E)/g,'')))throw Error('Unknown function');
    e=e.replace(/\^/g,'**');
    if(degree)e=e.replace(/Math\.(sin|cos|tan)\(([^()]*)\)/g,'Math.$1(($2)*Math.PI/180)');
    const value=Function('"use strict";return ('+e+')')();
    if(typeof value!=='number'||!Number.isFinite(value))throw Error('Math error');
    return Number(value.toPrecision(12));
  }
  function drawHistory(){
    const h=readHistory();
    $id('sciHistory').innerHTML=h.length?h.slice(0,12).map((x,i)=>'<div class="sci-history-row"><span>'+x.expr.replace(/</g,'&lt;')+'</span><b>'+x.value+'</b></div>').join(''):'<p class="muted">No calculations yet. Your recent results will appear here.</p>';
  }
  function calculate(){
    const expr=$id('sciExpr').value.trim();if(!expr)return;
    try{
      const result=safeCalculate(expr);$id('sciAnswer').textContent=String(result);
      const h=readHistory();h.unshift({expr,value:String(result),at:Date.now()});localStorage.setItem('dt-calc-history',JSON.stringify(h.slice(0,50)));drawHistory();
    }catch(e){$id('sciAnswer').textContent='Check expression';}
  }
  function insert(v){const el=$id('sciExpr');const a=el.selectionStart??el.value.length,b=el.selectionEnd??el.value.length;el.value=el.value.slice(0,a)+v+el.value.slice(b);el.focus();el.setSelectionRange(a+v.length,a+v.length)}
  function show(){
    const modal=$id('modal');modal.classList.add('show','scientific-mode');
    $id('mtitle').textContent='Scientific Calculator';
    $id('mbody').innerHTML=`
      <div class="sci-top"><div><b style="font-size:19px">Scientific Calculator</b><div class="muted">Full calculation workspace · history · memory</div></div><button id="sciClose" class="pill">Close ✕</button></div>
      <div class="sci-tools"><button id="sciAngle">Angle: DEG</button><button id="sciMemoryClear">MC</button><button id="sciMemoryRecall">MR</button><button id="sciMemoryAdd">M+</button><button id="sciMemorySubtract">M−</button></div>
      <div class="sci-display"><div class="muted" style="text-align:right">Expression</div><input id="sciExpr" class="sci-expression" inputmode="decimal" autocomplete="off" placeholder="0"><div id="sciAnswer" class="sci-answer">0</div></div>
      <div class="sci-grid">
      ${['sin(','cos(','tan(','log(','ln(','asin(','acos(','atan(','sqrt(','cbrt(','(',' )','^','%','÷','7','8','9','⌫','×','4','5','6','AC','−','1','2','3','π','+','0','.','E','Ans','='].map(k=>'<button class="sci-key '+('sin( cos( tan( log( ln( asin( acos( atan( sqrt( cbrt( π E'.includes(k)?'fn ':'')+('÷ × − + ^ %'.includes(k)?'op ':'')+(k==='='?'equal':'')+'" data-key="'+k+'">'+k+'</button>').join('')}
      </div>
      <div class="sci-history"><div style="display:flex;justify-content:space-between;align-items:center"><b>Calculation history</b><button id="sciClearHistory" class="pill">Clear</button></div><div id="sciHistory"></div></div>`;
    drawHistory();
    $id('sciClose').onclick=()=>{modal.classList.remove('show','scientific-mode')};
    $id('sciAngle').onclick=()=>{degree=!degree;$id('sciAngle').textContent='Angle: '+(degree?'DEG':'RAD')};
    $id('sciMemoryClear').onclick=()=>memory=0;
    $id('sciMemoryRecall').onclick=()=>insert(String(memory));
    $id('sciMemoryAdd').onclick=()=>{try{memory+=safeCalculate($id('sciExpr').value)}catch{}};
    $id('sciMemorySubtract').onclick=()=>{try{memory-=safeCalculate($id('sciExpr').value)}catch{}};
    $id('sciClearHistory').onclick=()=>{localStorage.removeItem('dt-calc-history');drawHistory()};
    $id('sciExpr').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();calculate()}};
    $id('mbody').querySelector('.sci-grid').onclick=e=>{const b=e.target.closest('[data-key]');if(!b)return;const k=b.dataset.key;
      if(k==='=')return calculate();if(k==='AC'){$id('sciExpr').value='';$id('sciAnswer').textContent='0';return}
      if(k==='⌫'){const el=$id('sciExpr'),p=el.selectionStart??el.value.length;el.value=el.value.slice(0,Math.max(0,p-1))+el.value.slice(p);return}
      if(k==='Ans')return insert($id('sciAnswer').textContent);insert(k==='÷'?'/':k==='×'?'*':k==='−'?'-':k);
    };
  }
  // Intercept the existing simple calculator launcher and route to the full module.
  document.addEventListener('click',e=>{
    const b=e.target.closest('#tools [data-id="calc"]');if(!b)return;
    e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();show();
  },true);
  const close=$id('close');if(close){close.addEventListener('click',()=>{$id('modal').classList.remove('scientific-mode')})}
})();

/* Daily Tools v3: dedicated tool workspace, favorites and device backup. */
(function(){
 const style=document.createElement('style');
 style.textContent='#modal.tool-workspace{display:flex;align-items:stretch;padding:0;background:#06112a}#modal.tool-workspace .dialog{width:100%;height:100%;max-height:100%;max-width:100%;border:0;border-radius:0;padding:18px;background:radial-gradient(ellipse at 90% 0,#153b75 0,transparent 38%),#08162f;overflow:auto}#modal.tool-workspace .head{position:sticky;top:-18px;z-index:2;padding:8px 0 14px;background:#08162f}#modal.tool-workspace #mtitle{font-size:22px}.workspace-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 18px}.workspace-top .secondary{width:auto;margin:0;min-width:104px}.workspace-panel{max-width:720px;margin:0 auto}#modal.tool-workspace #mbody>.primary{max-width:720px;display:block;margin:18px auto}#modal.tool-workspace .result{max-width:720px;margin:16px auto;font-size:16px;line-height:1.6}.workspace-history{max-width:720px;margin:18px auto;padding:16px;border:1px solid #294875;border-radius:16px;background:#0b1d3d}.workspace-history h3{margin:0 0 8px;font-size:16px}.workspace-history-row{padding:10px 0;border-top:1px solid #233d65;color:#dce8fa;overflow-wrap:anywhere}.workspace-actions{display:flex;gap:9px;flex-wrap:wrap;max-width:720px;margin:12px auto}.workspace-actions button{flex:1;min-width:120px}.tool-fav{color:#ffd66b!important}';
 document.head.appendChild(style);
 const modal=document.getElementById('modal'),mbody=document.getElementById('mbody');
 const fav=()=>{try{return JSON.parse(localStorage.getItem('dt-favorites')||'[]')}catch{return[]}};
 const hist=()=>{try{return JSON.parse(localStorage.getItem('dt-tool-history')||'{}')}catch{return{}}};
 const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const legacyOpen=open;
 open=function(id){
   legacyOpen(id);
   const item=data.find(x=>x[0]===id); if(!item)return;
   modal.classList.add('tool-workspace');
   const head=document.createElement('div');head.className='workspace-top';
   const saved=fav().includes(id);
   head.innerHTML='<span class="muted">Dedicated workspace · Saved on this device</span><button class="secondary '+(saved?'tool-fav':'')+'" id="workspaceFav">'+(saved?'★ Saved':'☆ Save tool')+'</button>';
   mbody.insertBefore(head,mbody.firstChild);
   const panel=document.createElement('div');panel.className='workspace-panel';
   const actions=document.createElement('div');actions.className='workspace-actions';
   actions.innerHTML='<button class="secondary" id="workspaceCopy">Copy result</button><button class="secondary" id="workspaceReset">Reset inputs</button>';
   const history=document.createElement('section');history.className='workspace-history';
   const renderHistory=()=>{const h=hist()[id]||[];history.innerHTML='<h3>Recent results</h3>'+(h.length?h.slice(0,8).map(x=>'<div class="workspace-history-row"><div>'+esc(x.result)+'</div><small class="muted">'+esc(x.date)+'</small></div>').join(''):'<p class="muted">Your calculations for this tool will be saved here.</p>')};
   [...mbody.children].filter(n=>n!==head).forEach(n=>panel.appendChild(n));
   mbody.appendChild(panel);mbody.appendChild(actions);mbody.appendChild(history);renderHistory();
   const run=document.getElementById('run');
   if(run){const prior=run.onclick;run.onclick=()=>{if(prior)prior();setTimeout(()=>{const r=document.getElementById('result');if(r&&!r.hidden){const all=hist();all[id]=[{result:r.innerText||r.textContent,date:new Date().toLocaleString()},...(all[id]||[])].slice(0,30);save('dt-tool-history',all);renderHistory()}},0)}}
   document.getElementById('workspaceFav').onclick=()=>{let f=fav();if(f.includes(id))f=f.filter(x=>x!==id);else f.unshift(id);save('dt-favorites',f);const b=document.getElementById('workspaceFav');b.textContent=f.includes(id)?'★ Saved':'☆ Save tool';b.classList.toggle('tool-fav',f.includes(id))};
   document.getElementById('workspaceCopy').onclick=async()=>{const r=document.getElementById('result'),value=r&&!r.hidden?(r.innerText||r.textContent):'';if(!value){alert('Calculate a result first.');return}try{await navigator.clipboard.writeText(value)}catch{const t=document.createElement('textarea');t.value=value;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}alert('Result copied.')};
   document.getElementById('workspaceReset').onclick=()=>{panel.querySelectorAll('input,textarea').forEach(e=>{e.value=e.type==='color'?'#1677ff':''});panel.querySelectorAll('select').forEach(e=>e.selectedIndex=0);const r=document.getElementById('result');if(r){r.hidden=true;r.innerHTML=''}};
 };
 document.getElementById('close').addEventListener('click',()=>modal.classList.remove('tool-workspace'));
 const exportBtn=document.getElementById('exportBackup');
 if(exportBtn)exportBtn.onclick=()=>{const backup={app:'Daily Tools',version:3,language:localStorage.getItem('dt-lang')||'en',favorites:fav(),history:hist(),calculatorHistory:JSON.parse(localStorage.getItem('dt-calc-history')||'[]'),exportedAt:new Date().toISOString()};const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='daily-tools-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
 const toolsRoot=document.getElementById('tools');
 if(toolsRoot)toolsRoot.addEventListener('change',e=>{if(e.target.id!=='importBackup')return;const file=e.target.files&&e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const b=JSON.parse(reader.result);if(b.app!=='Daily Tools')throw Error();if(b.language&&['en','ur','es','ar'].includes(b.language)){localStorage.setItem('dt-lang',b.language);localStorage.setItem('dt-favorites',JSON.stringify(b.favorites||[]));localStorage.setItem('dt-tool-history',JSON.stringify(b.history||{}));localStorage.setItem('dt-calc-history',JSON.stringify(b.calculatorHistory||[]));alert('Backup restored. Reload the app to apply all settings.')}else throw Error()}catch{alert('Invalid or unsupported backup file.')}};reader.readAsText(file)});
 const originalRender=render;
 render=function(){originalRender();if(page==='settings'){const box=document.querySelector('#tools .account-box');if(box&&!document.getElementById('clearLocalData')){const more=document.createElement('div');more.className='account-box';more.innerHTML='<h3>Privacy & storage</h3><p>Favorites and calculation history stay on this device unless you export a backup.</p><button class="secondary" id="clearLocalData">Clear saved tool history</button><button class="secondary" id="clearFavorites">Clear favorites</button>';document.getElementById('tools').appendChild(more);document.getElementById('clearLocalData').onclick=()=>{if(confirm('Clear all saved calculation history?')){localStorage.removeItem('dt-tool-history');localStorage.removeItem('dt-calc-history');alert('History cleared.')}};document.getElementById('clearFavorites').onclick=()=>{if(confirm('Remove all favorite tools?')){localStorage.removeItem('dt-favorites');alert('Favorites cleared.')}}}}};
})();


/* Ensure account backup exports all locally stored app data. */
(function(){
 const baseShowAccount=showAccount;
 showAccount=function(){
   baseShowAccount();
   const b=document.getElementById('exportBackup');
   if(b)b.onclick=()=>{
     const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||JSON.stringify(d))}catch{return d}};
     const payload={app:'Daily Tools',version:3,language:localStorage.getItem('dt-lang')||'en',favorites:read('dt-favorites',[]),history:read('dt-tool-history',{}),calculatorHistory:read('dt-calc-history',[]),exportedAt:new Date().toISOString()};
     const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='daily-tools-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
   };
 };
})();


/* Daily Tools v4: individual mini-app landing panels for every tool. */
(function installMiniAppScreens(){
  const css=document.createElement('style');
  css.textContent=`
  #modal.tool-workspace .miniapp-hero{--accent:#18d4e8;position:relative;overflow:hidden;max-width:720px;margin:4px auto 18px;padding:22px;border:1px solid color-mix(in srgb,var(--accent),transparent 48%);border-radius:22px;background:radial-gradient(circle at 92% 10%,color-mix(in srgb,var(--accent),transparent 72%),transparent 42%),linear-gradient(135deg,#102953,#0a1938)}
  .miniapp-hero:after{content:"";position:absolute;width:130px;height:130px;border:1px solid color-mix(in srgb,var(--accent),transparent 70%);border-radius:50%;right:-38px;bottom:-72px;box-shadow:0 0 0 18px color-mix(in srgb,var(--accent),transparent 90%),0 0 0 38px color-mix(in srgb,var(--accent),transparent 94%)}
  .miniapp-kicker{font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:var(--accent);font-weight:800}
  .miniapp-titleline{display:flex;align-items:center;gap:13px;margin:8px 0}
  .miniapp-icon{width:54px;height:54px;flex:none;display:grid;place-items:center;border-radius:17px;background:color-mix(in srgb,var(--accent),#07152f 78%);font-size:29px}
  .miniapp-titleline h2{margin:0;font-size:23px;line-height:1.15}
  .miniapp-desc{margin:8px 0 0;color:#c1d1ed;line-height:1.55;max-width:520px}
  .miniapp-meta{display:flex;gap:8px;flex-wrap:wrap;margin-top:15px}
  .miniapp-meta span{font-size:11px;padding:6px 10px;border-radius:999px;background:#07152f;color:#c5d6f2;border:1px solid #294875}
  .miniapp-related{max-width:720px;margin:16px auto;padding:14px;border:1px solid #294875;border-radius:16px;background:#0b1d3d}
  .miniapp-related h3{font-size:14px;margin:0 0 10px}
  .miniapp-related-list{display:flex;gap:8px;overflow-x:auto}
  .miniapp-related button{white-space:nowrap;border:1px solid #31517f;background:#10264d;color:#eaf2ff;border-radius:12px;padding:9px 12px}
  #modal.tool-workspace .workspace-panel>.muted{max-width:720px;margin:0 auto 12px}
  `;
  document.head.appendChild(css);
  const palettes={
    'Calculators':'#39c6ff','Date & Time':'#a78bfa','Converters':'#20d9b5',
    'Health & Fitness':'#fb7185','Travel':'#fbbf24','Text Tools':'#60a5fa',
    'Everyday':'#c084fc','Education':'#34d399','Business':'#f59e0b','Mathematics':'#22d3ee'
  };
  const prev=window.open;
  window.open=function(id){
    prev(id);
    const item=data.find(x=>x[0]===id);
    const panel=document.querySelector('#mbody .workspace-panel');
    if(!item||!panel||document.getElementById('miniappHero'))return;
    const accent=palettes[item[2]]||'#18d4e8';
    const hero=document.createElement('section');
    hero.className='miniapp-hero';hero.id='miniappHero';hero.style.setProperty('--accent',accent);
    hero.innerHTML='<div class="miniapp-kicker">Daily Tools · Mini App</div><div class="miniapp-titleline"><div class="miniapp-icon">'+item[3]+'</div><div><h2>'+item[1]+'</h2><div class="muted">'+item[2]+'</div></div></div><p class="miniapp-desc">'+item[4]+'. Enter your values below and calculate instantly. Your recent results are saved on this device.</p><div class="miniapp-meta"><span>✓ Works on device</span><span>↻ Recent history</span><span>☆ Save to favourites</span></div>';
    panel.insertBefore(hero,panel.firstChild);
    const related=data.filter(x=>x[0]!==id&&x[2]===item[2]).slice(0,5);
    if(related.length){
      const box=document.createElement('section');box.className='miniapp-related';
      box.innerHTML='<h3>More '+item[2]+' tools</h3><div class="miniapp-related-list">'+related.map(x=>'<button type="button" data-miniapp-related="'+x[0]+'">'+x[3]+' '+x[1]+'</button>').join('')+'</div>';
      document.querySelector('#mbody').appendChild(box);
      box.addEventListener('click',e=>{const b=e.target.closest('[data-miniapp-related]');if(!b)return;window.open(b.dataset.miniappRelated)});
    }
    const title=document.getElementById('mtitle');if(title)title.textContent=item[1];
  };
})();


/* Daily Tools v6: mini-app swipe minimize/restore and startup splash timing. */
(function installImmersiveWorkspace(){
  const modal=document.getElementById('modal');
  const nav=document.getElementById('bottomNav');
  const close=document.getElementById('close');
  const splash=document.getElementById('bootSplash');
  if(splash) window.setTimeout(()=>splash.classList.add('done'),1100);
  if(!modal)return;
  if(close){close.setAttribute('aria-label','Close mini app');close.title='Close mini app';}
  const sync=()=>{
    const open=modal.classList.contains('show');
    if(!open)modal.classList.remove('is-minimized');
    if(nav){
      nav.style.display=open&&!modal.classList.contains('is-minimized')?'none':'';
    }
  };
  new MutationObserver(sync).observe(modal,{attributes:true,attributeFilter:['class']});
  sync();
  let start=null;
  modal.addEventListener('pointerdown',e=>{
    if(!modal.classList.contains('show'))return;
    const rect=modal.getBoundingClientRect();
    const y=e.clientY-rect.top;
    const minimized=modal.classList.contains('is-minimized');
    if((!minimized&&y>115)||(minimized&&y<rect.height-110))return;
    start={x:e.clientX,y:e.clientY,id:e.pointerId};
  },{passive:true});
  modal.addEventListener('pointerup',e=>{
    if(!start||start.id!==e.pointerId)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.abs(dy)>65&&Math.abs(dy)>Math.abs(dx)*1.25){
      if(dy>0&&!modal.classList.contains('is-minimized'))modal.classList.add('is-minimized');
      else if(dy<0&&modal.classList.contains('is-minimized'))modal.classList.remove('is-minimized');
    }
    start=null;
    sync();
  },{passive:true});
  modal.addEventListener('pointercancel',()=>{start=null},{passive:true});
  if(close)close.addEventListener('click',()=>{modal.classList.remove('is-minimized')});
})();

/* Apply saved appearance preference on startup. */
(function dailyToolsApplySavedTheme(){const mode=localStorage.getItem('dt-theme')||'dark';const actual=mode==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):mode;document.documentElement.dataset.theme=actual;})();

// Expose the fully-enhanced renderer to the native WebView startup controller.
window.render = render;
