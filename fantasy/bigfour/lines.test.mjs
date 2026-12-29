import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';

const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('../../golf/market.js', import.meta.url), 'utf8'), sandbox);
runInContext(readFileSync(new URL('../../golf/lines.js', import.meta.url), 'utf8'), sandbox);
runInContext(readFileSync(new URL('./lines.js', import.meta.url), 'utf8'), sandbox);
const L = sandbox.BigFourLines;
const board = JSON.parse(readFileSync(new URL('./wk17.json', import.meta.url), 'utf8'));
const winner = board.lines[0];

const opened = L.liveSides(winner, {});
if (opened[0].odds !== '-280' || opened[0].openOdds !== '-280') throw new Error('dave open ' + JSON.stringify(opened[0]));
if (opened[1].odds !== '+225' || opened[1].openOdds !== '+225') throw new Error('legal open ' + JSON.stringify(opened[1]));
if (L.moveText(opened[0]) !== 'Open -280') throw new Error('unmoved text ' + L.moveText(opened[0]));
if (L.oddsFromCents(opened[0].cents) === '-280') throw new Error('round trip should still miss -280');

const seeded = L.liveSides(winner, { o0: { c: opened[0].cents, t: 1 }, o1: { c: opened[1].cents, t: 1 } });
if (seeded[0].odds !== '-280' || seeded[1].odds !== '+225') throw new Error('seeded open ' + JSON.stringify(seeded));
if (L.moveText(seeded[0]).includes('→')) throw new Error('seeded showed movement');

const movedLive = L.liveSides(winner, { o0: { c: 77, t: 2 }, o1: { c: 28, t: 2 } });
if (movedLive[0].odds === '-280') throw new Error('moved dave still open');
if (L.moveText(movedLive[0]) !== 'Open -280 → Now ' + movedLive[0].odds) throw new Error('moved text ' + L.moveText(movedLive[0]));

const bijan = board.lines[5].outcomes.find(o => o.name === 'Bijan Robinson');
const top = L.liveSides(board.lines[5], {});
const bijanSide = top.find(s => s.label === 'Bijan Robinson');
if (!bijan || bijanSide.odds !== '+1502' || bijanSide.cents !== 6) throw new Error('bijan open ' + JSON.stringify(bijanSide));
const bijanStay = L.move(top, {}, 5);
const bijanMoved = bijanStay.find(s => s.openCents === 6);
if (!bijanMoved || bijanMoved.cents !== 6) throw new Error('bijan opening price was clamped ' + JSON.stringify(bijanStay));

const moved = L.move(
  [{ id: 'o0', cents: 74, openCents: 74, openOdds: '-280' }, { id: 'o1', cents: 31, openCents: 31, openOdds: '+225' }],
  { a: { line: '0', side: 'o0', a: 30 }, b: { line: '0', side: 'o1', a: 10 } },
  0
);
if (!(moved[0].cents > 74) || !(moved[1].cents < 31)) throw new Error('move ' + JSON.stringify(moved));
if (moved.some(s => s.cents < 8 || s.cents > 92)) throw new Error('bounds');

const flat = L.move([{ id: 'o0', cents: 50, openCents: 50 }, { id: 'o1', cents: 50, openCents: 50 }], {}, 0);
if (flat[0].cents !== 50) throw new Error('no action');

const openSides = L.openingSides(winner);
const afterDave = L.move(openSides, { a: { line: '0', side: 'o0', a: 10 } }, 0);
if (!(afterDave[0].cents > openSides[0].cents)) throw new Error('dave bet should lift dave ' + JSON.stringify(afterDave));
const liveAfterDave = openSides.map((s, i) => Object.assign({}, s, { cents: afterDave[i].cents, odds: afterDave[i].odds }));
const afterEqual = L.move(liveAfterDave, {
  a: { line: '0', side: 'o0', a: 10 },
  b: { line: '0', side: 'o1', a: 10 }
}, 0);
if (afterEqual[0].cents !== openSides[0].cents || afterEqual[1].cents !== openSides[1].cents) {
  throw new Error('equal money should return to open ' + JSON.stringify(afterEqual));
}
if (afterEqual[0].odds !== '-280' || afterEqual[1].odds !== '+225') throw new Error('equal odds ' + JSON.stringify(afterEqual));
if (!afterEqual[0].moved) throw new Error('return to open should count as a move');

if (L.slipsForMarket({ line: 0, side: 'o0' }, 0).length !== 1) throw new Error('one slip');
if (L.slipsForMarket({ line: 0, side: 'o0' }, 1).length !== 0) throw new Error('other market slip');
if (L.slipsForMarket({ line: -1, side: '' }, 0).length !== 0) throw new Error('closed slip');

const page = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
if (!page.includes('marketSlip(line,i)')) throw new Error('board missing single market slip');
if (/pillbtn/.test(page) || />YES</.test(page) || />NO</.test(page)) throw new Error('Yes/No pills remain');
if ((page.match(/id="slip"/g) || []).length !== 1) throw new Error('slip template count');
if (!page.includes('compactChart')) throw new Error('markets missing compact charts');
if (!page.includes('featured')) throw new Error('moneyline should keep the matchup chart');

console.log('lines ok', moved.map(s => s.cents).join(','), afterEqual.map(s => s.cents).join(','));
