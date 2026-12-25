// Run with: node --test test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(__dirname + '/app.js', 'utf8');
function workshop() {
  const elements = new Map(), storage = new Map(), listeners = {};
  function element(selector) {
    if (!elements.has(selector)) elements.set(selector, {
      innerHTML: '', textContent: '', style: {}, open: false,
      addEventListener() {}, showModal() { this.open = true; },
      close() { this.open = false; }, click() {}
    });
    return elements.get(selector);
  }
  const context = vm.createContext({
    document: {querySelector: element, addEventListener: (type, fn) => listeners[type] = fn},
    localStorage: {getItem: k => storage.get(k) || null, setItem: (k,v) => storage.set(k,v)},
    location: {hash: ''}, window: {addEventListener() {}},
    setTimeout() {}, clearTimeout() {}, console
  });
  vm.runInContext(source, context);
  return {run: code => vm.runInContext(code, context), element, storage, listeners};
}
test('overview renders examples and navigation', () => {
  const w = workshop();
  assert.match(w.element('#content').innerHTML, /Small fixes/);
  assert.match(w.element('#content').innerHTML, /Loose kitchen cabinet hinge/);
  w.run("navigate('parts')");
  assert.match(w.element('#content').innerHTML, /Assorted wood screws/);
});
test('search and status filters narrow repair results', () => {
  const w = workshop();
  w.run("navigate('repairs'); query='tap'; updateResults()");
  assert.match(w.element('#repair-results').innerHTML, /Bathroom tap drip/);
  assert.doesNotMatch(w.element('#repair-results').innerHTML, /cabinet hinge/);
  w.run("filter='Complete'; updateResults()");
  assert.match(w.element('#repair-results').innerHTML, /No repairs match/);
});
test('backup validation rejects invalid input and normalizes quantities', () => {
  const w = workshop();
  assert.throws(() => w.run('validate({version:2,repairs:[],parts:[]})'));
  assert.equal(w.run("validate({version:1,repairs:[],parts:[{name:'Screw',qty:-3}]}).parts[0].qty"), 0);
});
test('user text is escaped before rendering', () => {
  const w = workshop();
  assert.equal(w.run("esc('<script>')"), '&lt;script&gt;');
  w.run("state.repairs[0].title='<img src=x>'; overview()");
  assert.match(w.element('#content').innerHTML, /&lt;img src=x&gt;/);
});
test('completion and quantity changes persist locally', () => {
  const w = workshop();
  w.listeners.click({target:{closest:()=>({dataset:{complete:'a1'}})}});
  assert.equal(JSON.parse(w.storage.get('patchbay-workshop-v1')).repairs[0].status, 'Complete');
  w.listeners.click({target:{closest:()=>({dataset:{step:'1',id:'p1'}})}});
  assert.equal(JSON.parse(w.storage.get('patchbay-workshop-v1')).parts[0].qty, 25);
});
