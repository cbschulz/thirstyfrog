import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';

const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('./settle.js', import.meta.url), 'utf8'), sandbox);
const S = sandbox.BigFourSettle;
const board = JSON.parse(readFileSync(new URL('./wk17.json', import.meta.url), 'utf8'));

const scores = {
  teams: { dave: 148.2, legal: 110.4, highview: 121.0, tulsa: 150.6 },
  players: {
    allen: { pts: 28.4 }, goff: { pts: 18.1 }, bowers: { pts: 22.0 }, jeanty: { pts: 17.2 }, bijan: { pts: 19.4 }, champ_field: { pts: 14.0 },
    purdy: { pts: 24.1 }, jsn: { pts: 26.8 }, williams: { pts: 19.0 }, cmc: { pts: 18.2 }, chase: { pts: 26.8 }, lamb: { pts: 12.4 }, third_field: { pts: 11.0 }
  }
};

const lines = S.apply(board, scores, null);
function res(i) { return lines[i].result; }
if (res(0) !== 'o0') throw new Error('champ winner ' + res(0));
if (res(1) !== 'o0') throw new Error('champ spread ' + res(1));
if (res(2) !== 'over') throw new Error('dave total');
if (res(3) !== 'under') throw new Error('legal total');
if (res(4) !== 'over') throw new Error('champ game');
if (res(5) !== 'o0') throw new Error('champ top ' + res(5));
if (res(6) !== 'over') throw new Error('bijan');
if (res(7) !== 'over') throw new Error('bowers');
if (res(8) !== 'under') throw new Error('jeanty');
if (res(9) !== 'o0') throw new Error('third winner');
if (res(10) !== 'o0') throw new Error('third spread');
if (res(11) !== 'under') throw new Error('highview total');
if (res(12) !== 'over') throw new Error('tulsa total');
if (res(13) !== 'over') throw new Error('third game');
if (!res(14).deadheat || res(14).winners.join(',') !== 'o1,o4') throw new Error('third top ' + JSON.stringify(res(14)));
if (res(15) !== 'under') throw new Error('lamb');
if (res(16) !== 'over') throw new Error('jsn');
if (res(17) !== 'under') throw new Error('cmc');
if (res(18) !== 'o0') throw new Error('high team ' + res(18));

const dnp = S.apply(board, {
  teams: scores.teams,
  players: Object.assign({}, scores.players, { bijan: { dnp: true }, champ_field: { pts: 30 } })
}, null);
if (!dnp[6].result.push) throw new Error('bijan void');
if (dnp[5].result !== 'o5') throw new Error('dnp loses top scorer ' + JSON.stringify(dnp[5].result));

const forced = S.apply(board, scores, { 0: { result: 'o1' } });
if (forced[0].result !== 'o1' || !forced[0].override) throw new Error('override');

if (!S.locked(board.lines[9], Date.parse('2026-12-31T19:15:00-06:00'))) throw new Error('third locks');
if (S.locked(board.lines[0], Date.parse('2026-12-31T19:15:00-06:00'))) throw new Error('champ still open');
if (board.lines.length !== 19) throw new Error('count');
console.log('big four settle ok', board.lines.length);
