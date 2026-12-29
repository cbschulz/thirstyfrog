import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';

const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('./market.js', import.meta.url), 'utf8'), sandbox);
runInContext(readFileSync(new URL('./lines.js', import.meta.url), 'utf8'), sandbox);
const L = sandbox.ToriiLines;
const fantasy = JSON.parse(readFileSync(new URL('../fantasy/bigfour/wk17.json', import.meta.url), 'utf8'));
const colonial = JSON.parse(readFileSync(new URL('./colonial/wed-1115.json', import.meta.url), 'utf8'));

function checkBoard(name, lines, retired) {
  lines.forEach((line, i) => {
    if (retired && retired(line)) return;
    const bag = L.uniqueOutcomes(line);
    if (bag.sides.length < 2) throw new Error(name + ' line ' + i + ' has too few outcomes');
    const ids = bag.sides.map(s => s.id);
    if (new Set(ids).size !== ids.length) throw new Error(name + ' duplicate ids on ' + line.title);
    bag.sides.forEach(s => {
      if (/^(yes|no)$/i.test(s.label)) throw new Error(name + ' Yes/No on ' + line.title);
    });
    if (bag.kind === 'two' && bag.sides.length !== 2) throw new Error(name + ' two-way mismatch ' + line.title);
  });
}

checkBoard('fantasy', fantasy.lines);
checkBoard('colonial', colonial.lines, line => line.retired || /^Top 2 finish/i.test(line.title || ''));

const h2h = colonial.lines.find(l => /Treger vs Stephen Draper/.test(l.title));
const h2hOffers = L.offers(h2h);
if (h2hOffers.kind !== 'two') throw new Error('h2h should be two-way');
if (h2hOffers.sides[0].button !== 'Treger +115' || h2hOffers.sides[1].button !== 'Draper -135') {
  throw new Error('h2h buttons ' + JSON.stringify(h2hOffers.sides));
}

const ou = fantasy.lines.find(l => l.title === 'Dave team total');
const ouOffers = L.offers(ou);
if (ouOffers.sides[0].label !== 'Over 135.5' || ouOffers.sides[1].label !== 'Under 135.5') {
  throw new Error('ou labels ' + JSON.stringify(ouOffers.sides));
}

const phone = { id: 'phonecheck1115', line: '2', side: 'o1', a: 10, px: 43, uid: 'phone', st: 'open', title: 'Phone Check 1115', label: 'Stephen Draper' };
const mapped = L.openingSides(colonial.lines[Number(phone.line)]).find(s => s.id === phone.side);
if (!mapped || mapped.label !== 'Stephen Draper') throw new Error('phone check side lost ' + JSON.stringify(mapped));
if (phone.a !== 10 || phone.px !== 43 || phone.side !== 'o1') throw new Error('phone check stake changed');

const colonialPage = readFileSync(new URL('./colonial/group.html', import.meta.url), 'utf8');
if (/yesbtn/.test(colonialPage) || /Yes '\+s\.cents/.test(colonialPage)) throw new Error('Colonial still renders Yes buttons');
if (!colonialPage.includes('compactChart')) throw new Error('Colonial missing compact charts');
if (!colonialPage.includes('moveLine')) throw new Error('Colonial missing line movement');

const moved = L.move(L.openingSides(h2h), { a: { line: '2', side: 'o0', a: 20 } }, 2);
if (!(moved[0].cents > L.openingSides(h2h)[0].cents)) throw new Error('colonial h2h should move');
const live = L.openingSides(h2h).map((s, i) => Object.assign({}, s, { cents: moved[i].cents }));
const back = L.move(live, { a: { line: '2', side: 'o0', a: 20 }, b: { line: '2', side: 'o1', a: 20 } }, 2);
if (back[0].cents !== L.openingSides(h2h)[0].cents) throw new Error('colonial equal handle should return to open');

const lowNet = colonial.lines[0];
const openNet = L.openingSides(lowNet);
const proportional = {};
openNet.forEach((s, i) => { proportional['b' + i] = { line: '0', side: s.id, a: s.openCents }; });
const stayed = L.move(openNet, proportional, 0);
if (!stayed.every((s, i) => s.cents === openNet[i].cents && s.odds === openNet[i].odds)) {
  throw new Error('proportional handle should stay at open ' + JSON.stringify(stayed));
}

const chart = L.compactChart([
  { color: '#3DDC97', label: 'Treger', current: 26, points: [{ t: 1, c: 23 }, { t: 2, c: 26 }] },
  { color: '#FFB020', label: 'Draper', current: 29, points: [{ t: 1, c: 29 }, { t: 2, c: 29 }] }
]);
const ys = [...chart.matchAll(/[ML][\d.]+ ([\d.]+)/g)].map(m => Number(m[1]));
if (!(Math.max(...ys) - Math.min(...ys) > 20)) throw new Error('compact chart y-range too flat ' + ys.join(','));
if (L.colorFor('Brian S Treger', 0, 'dark') !== '#3DDC97') throw new Error('colonial chart color');
if (L.colorFor('Stephen Draper', 1, 'dark') === L.colorFor('Brian S Treger', 0, 'dark')) throw new Error('colonial colors not distinct');
['Brian S Treger', 'Stephen Draper', 'Michael R McCoy', 'Kyle R Wright', 'Heath Todd'].forEach((name, i) => {
  if (L.colorFor(name, i, 'dark') !== L.colorFor(name, i + 3, 'dark')) throw new Error('player color drifted for ' + name);
});
if (L.colorFor('Heath Todd', 4, 'dark') !== '#C084FC') throw new Error('todd color');

const snippet = JSON.parse(readFileSync(new URL('../db/rules.golf.colonial.lines.snippet.json', import.meta.url), 'utf8'));
const groupRead = snippet.golf_prices.$club.$date.$gid['.read'] || '';
if (!/golf_members/.test(groupRead) || !/admins/.test(groupRead)) throw new Error('snippet missing group price read');

console.log('offers ok', fantasy.lines.length, colonial.lines.filter(l => !l.retired).length);
