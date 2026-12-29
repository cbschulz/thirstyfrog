import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';

const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('../../golf/market.js', import.meta.url), 'utf8'), sandbox);
runInContext(readFileSync(new URL('./lines.js', import.meta.url), 'utf8'), sandbox);
const L = sandbox.BigFourLines;
const moved = L.move(
  [{ id: 'o0', cents: 74 }, { id: 'o1', cents: 31 }],
  { a: { line: '0', side: 'o0', a: 30 }, b: { line: '0', side: 'o1', a: 10 } },
  0
);
if (!(moved[0].cents > 74) || !(moved[1].cents < 31)) throw new Error('move ' + JSON.stringify(moved));
if (moved.some(s => s.cents < 8 || s.cents > 92)) throw new Error('bounds');
const flat = L.move([{ id: 'o0', cents: 50 }, { id: 'o1', cents: 50 }], {}, 0);
if (flat[0].cents !== 50) throw new Error('no action');
console.log('lines ok', moved.map(s => s.cents).join(','));
