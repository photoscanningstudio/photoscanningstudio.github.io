// Run with: node _chatbot-tests/test-pricing.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const context = {window: {}, document: {querySelector: () => null, getElementById: () => null, addEventListener: () => {}}};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root, 'site.js'), 'utf8'), context);
const estimate = context.window.PSSPricing.estimate;
for (const [p,s,n,c] of [
  [100, 0, 0, 5000],
  [200, 0, 0, 5000],
  [250, 0, 0, 6250],
  [500, 0, 0, 12500],
  [999, 0, 0, 24975],
  [1000, 0, 0, 25000],
  [1001, 0, 0, 25023],
  [1500, 0, 0, 36500],
  [2000, 0, 0, 48000],
  [2001, 0, 0, 48020],
  [2500, 0, 0, 58000],
  [3000, 0, 0, 68000],
  [4000, 0, 0, 88000],
  [5000, 0, 0, 108000],
  [10000, 0, 0, 208000],
  [0, 100, 0, 5000],
  [0, 200, 0, 9000],
  [0, 1000, 0, 45000],
  [0, 0, 1000, 45000],
  [100, 100, 0, 7000],
  [1000, 100, 0, 29500],
  [1500, 200, 100, 50000],
  [2500, 500, 500, 103000]
]) assert.equal(estimate([p,s,n]).total,c);
for (const [photos,total] of [[1,5000],[200,5000],[201,5025],[999,24975],[1000,25000],[1001,25023],[1500,36500],[2000,48000],[2001,48020],[3000,68000],[10000,208000]]) {
  assert.equal(estimate([photos,0,0]).total,total);
}
assert.equal(estimate([3001,100,100]).total,77020);
assert.equal(estimate([0,100,100]).total,9000);
assert.equal(estimate([100,100,0]).total,7000);
assert.equal(estimate([1,1,1]).total,5000);
for (const counts of [[0,0,0],[-1,0,0],[1.5,0,0],[Infinity,0,0],[Number.MAX_SAFE_INTEGER,0,0]]) {
  assert.ok(estimate(counts).error);
}
for (let photos = 1; photos <= 10000; photos++) {
  const cost = estimate([photos,0,0]).subtotal;
  const prev = photos === 1 ? 0 : estimate([photos-1,0,0]).subtotal;
  assert.equal(cost-prev, photos<=1000 ? 25 : photos<=2000 ? 23 : 20);
}
const chat = fs.readFileSync(path.join(root, 'chat-mascot.js'), 'utf8');
vm.runInContext(chat.split('// Native dialog')[0], context);
for (const answer of [...context.PSS_FAQ.map(item => item.a), ...Object.values(context.PSS_FALLBACK)]) {
  assert.ok(!/\$0\.(12|15|18|35)|12 cents|12¢/.test(answer), 'No retired pricing in chat');
}
assert.match(context.pssFindAnswer('How much does photo scanning cost?').a, /first 1,000.*\$0\.25.*next 1,000.*\$0\.23.*over 2,000.*\$0\.20/);
for (const question of ['How much for 100 slides and 500 photos?', 'How much for 1500 prints and 100 negatives?', 'Do I get a discount for 3000 photos?']) {
  assert.match(context.pssFindAnswer(question).a, /first 1,000.*0\.45.*combined.*#pricing/);
}
assert.match(context.pssFindAnswer('Will you honor my prior quote?').a, /honor existing quotes/);
assert.doesNotMatch(fs.readFileSync(path.join(root,'site.js'),'utf8'), /Ã|â€|�/);
console.log('PASS: pricing boundaries, mixed orders, minimum, invalid quantities, 10,000-count marginal rates, and chatbot pricing.');
