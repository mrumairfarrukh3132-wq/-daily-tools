const { JSDOM } = require('jsdom');
const fs = require('node:fs');
const assert = require('node:assert/strict');

const html = fs.readFileSync('public/index.html', 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
const dom = new JSDOM(html, {
  url: 'https://daily-tools.test/',
  runScripts: 'dangerously',
  pretendToBeVisual: true,
  beforeParse(window) {
    window.alert = () => {};
    window.confirm = () => true;
    window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {}, addEventListener() {}, removeEventListener() {} });
    window.scrollTo = () => {};
  }
});

try {
  const w = dom.window;
  const d = w.document;
  const appSource = fs.readFileSync('public/app.js', 'utf8');
  w.eval(appSource);

  assert.equal(w.getComputedStyle(d.getElementById('bootSplash')).display, 'none', 'Startup splash must not cover the app');
  assert.equal(w.getComputedStyle(d.getElementById('intro')).display, 'none', 'Intro gate must not block startup');
  assert.equal(w.getComputedStyle(d.getElementById('appShell')).display, 'block', 'Main app must be visible immediately');
  assert.ok(d.querySelectorAll('#tools .tool').length >= 8, 'Home screen should render tool cards immediately');
  assert.equal(typeof w.render, 'function', 'Main renderer should be exposed');
  console.log('PASS: app starts directly on the tools screen and renders home tools.');
} finally {
  dom.window.close();
}
process.exit(0);
