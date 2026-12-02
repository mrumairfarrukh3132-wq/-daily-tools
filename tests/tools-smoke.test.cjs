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
  const catalogueEnd = appSource.indexOf('];\\nconst labels', catalogueStart);
  assert.ok(catalogueStart >= 0 && catalogueEnd > catalogueStart, 'Tool catalogue should be present');
  const ids = [...appSource.slice(catalogueStart, catalogueEnd).matchAll(/\\['([^']+)'/g)].map(match => match[1]);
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
    split: {a:'100',b:'2'}, tip:{a:'100',b:'10',c:'2'},
    emi:{a:'10000',b:'5',c:'24'}, compound:{a:'1000',b:'5',c:'2'},
    savings:{a:'1200',b:'100'}, bmi:{a:'70',b:'175'}, calories:{a:'70',b:'175',c:'30'},
    pace:{a:'5',b:'30'}, fuel:{a:'100',b:'5'}, trip:{a:'100',b:'10',c:'250'},
    random:{a:'1',b:'10'}, aspect:{a:'1920',b:'1080',c:'1280'},
    grade:{a:'80',b:'100'}, breakEven:{a:'1000',b:'20',c:'10'},
    hourly:{a:'50000',b:'8',c:'26'}, overtime:{a:'200',b:'5'},
    percentagechange:{a:'100',b:'120'}, round:{a:'1.2345',b:'2'},
    roman:{a:'14'}, unix:{a:'1700000000'}, markup:{a:'100',b:'20'},
    commission:{a:'1000',b:'5'}, average:{a:'12, 18, 20, 25'}
  };
  const textValues = {
    words:'Daily tools are useful', case:'hello daily tools', reverse:'hello',
    clean:'  hello   daily   tools  ', sort:'zebra\\napple\\nbanana',
    duplicate:'apple\\nbanana\\napple', gpa:'3, 3.5'
  };

  for (const id of ids.filter(x => x !== 'calc')) {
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
    } catch (error) {
      failures.push({ id, error: error.message });
    } finally {
      d.getElementById('close').click();
      d.getElementById('modal').classList.remove('show','tool-workspace','scientific-mode');
    }
  }

  dom.window.close();
  if (failures.length) {
    console.error('Tool tests failed:', JSON.stringify(failures, null, 2));
    process.exitCode = 1;
  } else {
    console.log(`PASS: all ${ids.length} tools opened and returned visible results (including scientific calculator).`);
  }
})().catch(error => { console.error(error); dom?.window.close(); process.exitCode = 1; });
