const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const assert = require('node:assert/strict');

let dom;
(async () => {
  const html = fs.readFileSync('public/index.html', 'utf8').replace('<script src="./app.js"></script>', '');
  dom = new JSDOM(html, {
    url: 'https://daily-tools.test/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(window) {
      window.alert = () => {};
      window.confirm = () => true;
      window.scrollTo = () => {};
      window.URL.createObjectURL = () => 'blob:test';
      window.URL.revokeObjectURL = () => {};
    }
  });
  const appSource = fs.readFileSync('public/app.js', 'utf8');
  const catalogueStart = appSource.indexOf('const data=[');
  const catalogueEnd = appSource.indexOf('];\nconst labels', catalogueStart);
  assert.ok(catalogueStart >= 0 && catalogueEnd > catalogueStart, 'Tool catalogue should be present');
  const ids = [...appSource.slice(catalogueStart, catalogueEnd).matchAll(/\['([^']+)'/g)].map(match => match[1]);
  dom.window.eval(appSource);

  const w = dom.window, d = w.document;
  const failures = [];
  d.getElementById('startApp').click();
  assert.equal(ids.length, 50, `Expected 50 tools, found ${ids.length}`);

  // Exercise the scientific calculator through the same click path used by the UI.
  const calcCard = d.querySelector('#tools [data-id="calc"]');
  assert.ok(calcCard, 'Calculator card should be visible on Home');
  calcCard.click();
  const expr = d.getElementById('sciExpr');
  assert.ok(expr, 'Scientific calculator should open');
  expr.value = '2+3';
  expr.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  assert.equal(d.getElementById('sciAnswer').textContent, '5', 'Scientific calculator 2+3');
  d.getElementById('sciClose').click();

  const dates = { age: '2000-01-01', datediff: '2020-01-01', adddays: '2020-01-01', countdown: '2030-01-01' };
  const numeric = {
    a: '100', b: '2', c: '3',
    percent:{a:'100',b:'2'}, discount:{a:'100',b:'2'}, tax:{a:'100',b:'2'}, profit:{a:'100',b:'2'},
    split: {a:'100',b:'2'}, tip:{a:'100',b:'10',c:'2'},
    emi:{a:'10000',b:'5',c:'24'}, compound:{a:'1000',b:'5',c:'2'},
    savings:{a:'1200',b:'100'}, bmi:{a:'70',b:'175'}, calories:{a:'70',b:'175',c:'30'},
    length:{a:'100'}, weight:{a:'100'}, temp:{a:'100'}, area:{a:'100'}, volume:{a:'100'}, speed:{a:'100'}, data:{a:'100'},
    pace:{a:'5',b:'30'}, fuel:{a:'100',b:'5'}, trip:{a:'100',b:'10',c:'250'},
    random:{a:'1',b:'10'}, aspect:{a:'1920',b:'1080',c:'1280'},
    grade:{a:'80',b:'100'}, breakEven:{a:'1000',b:'20',c:'10'},
    hourly:{a:'50000',b:'8',c:'26'}, overtime:{a:'200',b:'5'},
    percentagechange:{a:'100',b:'120'}, round:{a:'1.2345',b:'2'},
    roman:{a:'14'}, base:{a:'100'}, unix:{a:'1700000000'}, markup:{a:'100',b:'20'},
    commission:{a:'1000',b:'5'}, average:{a:'12, 18, 20, 25'}
  };
  const textValues = {
    words:'Daily tools are useful', case:'hello daily tools', reverse:'hello',
    clean:'  hello   daily   tools  ', sort:'zebra\napple\nbanana',
    duplicate:'apple\nbanana\napple', gpa:'3, 3.5'
  };

  const expected = {
    percent:'2', discount:'98.00', tax:'102.00', profit:'-98.00',
    tip:'Each pays: 55.00', split:'50.00 each', compound:'1102.50', savings:'12 months',
    datediff:'2 days', time:'1.50 hours', length:'10.00000 cm', weight:'0.1000000 g',
    temp:'212.00 °F', area:'1076.392 ft²', volume:'0.1000000 litre', speed:'360.0000 km/h',
    bmi:'22.9', calories:'1649 kcal/day', pace:'6.00 min/km', fuel:'20.00 km/L',
    trip:'2500.00', roman:'XIV', base:'1100100', aspect:'720.00',
    color:'RGB 22, 119, 255', grade:'80.00%', gpa:'3.25',
    markup:'120.00', commission:'50.00', breakEven:'100',
    hourly:'240.38', overtime:'1500.00', average:'Mean: 18.7500',
    percentagechange:'20.00% increase', round:'1.23'
  };

  for (const id of ids.filter(x => x !== 'calc')) {
    console.log('Smoke testing tool:', id);
    try {
      w.open(id);
      const panel = d.querySelector('#mbody .workspace-panel');
      assert.ok(panel, 'workspace panel did not render');
      for (const el of panel.querySelectorAll('input,textarea')) {
        if (el.type === 'date') {
          el.value = id === 'datediff' && el.id === 'b' ? '2020-01-03' : (dates[id] || '2020-01-01');
        } else if (el.type === 'time') {
          el.value = el.id === 'a' ? '09:00' : '10:30';
        } else if (el.type === 'color') {
          el.value = '#1677ff';
        } else if (el.tagName === 'TEXTAREA') {
          el.value = textValues[id] || '12, 18, 20, 25';
        } else if (el.type === 'text') {
          el.value = textValues[id] || '3, 3.5';
        } else {
          el.value = (numeric[id] && numeric[id][el.id]) || (id === 'password' ? '16' : '10');
        }
      }
      const run = d.getElementById('run');
      assert.ok(run, 'Calculate button missing');
      run.click();
      const result = d.getElementById('result');
      assert.ok(result && !result.hidden, 'No visible result');
      const output = (result.textContent || '').trim();
      assert.ok(output.length > 0, 'Result is empty');
      assert.ok(!/Please complete|Please check your inputs|Enter valid numbers/.test(output), output);
      if (expected[id]) assert.ok(output.includes(expected[id]), `Expected ${id} to include ${expected[id]}, got: ${output}`);
      if (id === 'password') assert.equal(output.length, 16, 'Password length should be 16');
      if (id === 'random') assert.ok(Number(output) >= 1 && Number(output) <= 10, 'Random number should be in range');
      if (id === 'words') assert.ok(output.includes('4 words'), 'Word counter should count four words');
      if (id === 'reverse') assert.equal(output, 'olleh', 'Reverse text output');
      if (id === 'clean') assert.equal(output, 'hello daily tools', 'Clean spaces output');
      if (id === 'duplicate') assert.ok(output.includes('Removed 1 duplicate line(s)'), 'Duplicate remover should remove one duplicate');
    } catch (error) {
      failures.push({ id, error: error.message });
    } finally {
      d.getElementById('close').click();
      d.getElementById('modal').classList.remove('show','tool-workspace','scientific-mode');
    }
  }

  await new Promise(resolve => setTimeout(resolve, 0));
  dom.window.close();
  if (failures.length) {
    console.error('Tool tests failed:', JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  } else {
    console.log(`PASS: all ${ids.length} tools opened and returned visible results (including scientific calculator).`);
  }
})().catch(error => { console.error(error); dom?.window.close(); process.exitCode = 1; });
