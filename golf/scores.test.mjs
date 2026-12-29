import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';
const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('./scores.js', import.meta.url), 'utf8'), sandbox);
const S = sandbox.ToriiScores;
const group = JSON.parse(readFileSync(new URL('./colonial/wed-1115.json', import.meta.url), 'utf8'));

if (S.splitHcp(16).front !== 8 || S.splitHcp(16).back !== 8) throw new Error('even split');
if (S.splitHcp(17).front !== 9 || S.splitHcp(17).back !== 8) throw new Error('odd to front');
if (S.splitHcp(10).front !== 5 || S.splitHcp(14).front !== 7) throw new Error('other splits');

const scores = {
  treger: { f9: 44, b9: 45 },
  draper: { f9: 42, b9: 43 },
  mccoy: { f9: 40, b9: 41 },
  wright: { f9: 46, b9: 44 }
};
const applied = S.apply(group, scores, null);
if (!applied.card.complete) throw new Error('complete');
const mc = applied.card.rows.find(r => r.id === 'mccoy');
if (mc.gross !== 81 || mc.net !== 71 || mc.f9net !== 35 || mc.b9net !== 36) throw new Error('mccoy card ' + JSON.stringify(mc));
const wr = applied.card.rows.find(r => r.id === 'wright');
if (wr.f9net !== 37 || wr.b9net !== 36) throw new Error('wright split ' + JSON.stringify(wr));

function line(title) { return applied.lines.find(l => l.title === title); }
if (!line('Low net in the group').result.deadheat || line('Low net in the group').result.winners.join(',') !== 'o1,o2') throw new Error('low net ' + JSON.stringify(line('Low net in the group').result));
if (line('Low gross winner').result !== 'o0') throw new Error('low gross');
if (line('Best gross score').result !== 'over') throw new Error('best gross');
if (line('Michael R McCoy net score').result !== 'over') throw new Error('mccoy net');
if (line('Head to head, net: Brian S Treger vs Stephen Draper').result !== 'o1') throw new Error('h2h td');
if (line('Head to head, net: Michael R McCoy vs Kyle R Wright').result !== 'o0') throw new Error('h2h mw');
if (!line('Top 2 finish, net: Michael R McCoy').retired || line('Top 2 finish, net: Michael R McCoy').result) throw new Error('top2 retired');
if (!line('Top 2 finish, net: Kyle R Wright').retired || line('Top 2 finish, net: Kyle R Wright').auto) throw new Error('top2 retired wright');
if (line('Brian S Treger gross score').result !== 'over') throw new Error('treger gross');
if (!line('Front 9 leader, net').result.deadheat || line('Front 9 leader, net').result.winners.join(',') !== 'o1,o2') throw new Error('f9 ' + JSON.stringify(line('Front 9 leader, net').result));

const tied = S.apply(group, {
  treger: { f9: 40, b9: 40 },
  draper: { f9: 39, b9: 41 },
  mccoy: { f9: 38, b9: 40 },
  wright: { f9: 42, b9: 42 }
}, null);
const f9 = tied.lines[14].result;
if (!f9 || !f9.deadheat || f9.winners.join(',') !== 'o0,o1') throw new Error('f9 deadheat ' + JSON.stringify(f9));
if (tied.lines[0].override) throw new Error('no override');
const forced = S.apply(group, scores, { 0: { result: 'o0' } });
if (forced.lines[0].result !== 'o0' || !forced.lines[0].override) throw new Error('manual override');
if (group.lines.some(l => /birdie|eagle|Specials/i.test((l.section || '') + l.title))) throw new Error('specials remain');
console.log('score settle ok', applied.lines.length);
