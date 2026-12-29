import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';
const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('./settle.js', import.meta.url), 'utf8'), sandbox);
const S = sandbox.ToriiSettle;

const pending = S.summarize({
  groups: { g1: { lines: [{ status: 'open', title: 'Low net', result: null }] } },
  bets: { g1: { b1: { uid: 'a', line: '0', side: 'o0', a: 10, px: 40, st: 'open' } } },
  activity: { g1: { b1: { n: 'Ada', title: 'Low net', label: 'Ada', a: 10 } } }
});
if (!pending.pending || pending.payments.length || pending.people[0].open[0].label !== 'Ada') throw new Error('pending ' + JSON.stringify(pending));

const done = S.summarize({
  groups: {
    g1: { lines: [{ status: 'settled', title: 'Low net', result: 'o0' }] }
  },
  bets: {
    g1: {
      b1: { uid: 'a', line: '0', side: 'o0', a: 10, px: 40, st: 'open' },
      b2: { uid: 'b', line: '0', side: 'o1', a: 25, px: 60, st: 'open' }
    }
  },
  activity: {
    g1: {
      b1: { n: 'Ada', title: 'Low net', label: 'Ada' },
      b2: { n: 'Bea', title: 'Low net', label: 'Bea' }
    }
  }
});
if (done.pending) throw new Error('should be settled');
const ada = done.people.find(p => p.name === 'Ada');
const bea = done.people.find(p => p.name === 'Bea');
if (ada.net !== 15 || bea.net !== -15) throw new Error('nets ' + JSON.stringify(done.people));
if (done.payments.length !== 1 || done.payments[0].from !== 'Bea' || done.payments[0].to !== 'Ada' || done.payments[0].amt !== 15) throw new Error('pay ' + JSON.stringify(done.payments));

const live = S.board({
  groups: {
    g1: { lines: [{ status: 'settled', title: 'Low net', result: 'o0' }, { status: 'open', title: 'Best gross', result: null }] }
  },
  bets: {
    g1: {
      b1: { uid: 'a', line: '0', side: 'o0', a: 10, px: 40, st: 'open' },
      b2: { uid: 'b', line: '0', side: 'o1', a: 25, px: 60, st: 'open' },
      b3: { uid: 'c', line: '1', side: 'over', a: 10, px: 50, st: 'open' }
    }
  },
  activity: {
    g1: {
      b1: { n: 'Ada', label: 'Ada' },
      b2: { n: 'Bea', label: 'Bea' },
      b3: { n: 'Cam', label: 'Over' }
    }
  },
  self: { uid: 'd', name: 'Dee' }
});
const names = live.people.map(p => p.name + ':' + p.cash + '+' + p.openStake + '=' + p.net);
if (names.join(',') !== 'Ada:215+0=15,Cam:190+10=0,Dee:200+0=0,Bea:185+0=-15') throw new Error('board ' + names.join(','));
if (!live.pending || live.payments.length !== 1 || live.payments[0].from !== 'Bea' || live.payments[0].amt !== 15) throw new Error('live pay ' + JSON.stringify(live.payments));
const html = S.sectionsHTML(live, s => s);
if (!html.includes('🥇') || !html.includes('🥈') || !html.includes('🥉') || !html.includes('+ $10 in open bets')) throw new Error('medals');
if (!html.includes('+$15') || !html.includes('-$15') || !html.includes('Bea pays Ada $15')) throw new Error('owes ' + html);
if (!html.includes('Cash on hand, plus open bets at cost (stakes still riding).')) throw new Error('lede');
if (!html.includes('versus the $200 start')) throw new Error('start');

const heat = S.summarize({
  groups: { g1: { lines: [{ status: 'settled', title: 'Front 9 leader, net', result: { winners: ['o0', 'o1'], deadheat: true } }] } },
  bets: { g1: {
    b1: { uid: 'a', line: '0', side: 'o0', a: 10, px: 50, st: 'open' },
    b2: { uid: 'b', line: '0', side: 'o2', a: 10, px: 50, st: 'open' }
  } },
  activity: { g1: { b1: { n: 'Ada', label: 'Treger' }, b2: { n: 'Bea', label: 'Wright' } } }
});
const adaH = heat.people.find(p => p.name === 'Ada');
const beaH = heat.people.find(p => p.name === 'Bea');
if (adaH.net !== 5 || beaH.net !== -5) throw new Error('deadheat ' + JSON.stringify(heat.people));

const one = S.settleMarket({ status: 'settled', result: 'o0' }, { a: { line: '0', side: 'o0', a: 10, px: 55, uid: 'ada' } }, 0);
if (one.state !== 'refund' || one.reason !== 'one-sided' || one.pay[0].paid !== 10) throw new Error('one sided ' + JSON.stringify(one));

const oneBoard = S.board({
  groups: { g1: { lines: [{ status: 'settled', title: 'McCoy net', result: 'over' }] } },
  bets: { g1: { b1: { uid: 'a', line: '0', side: 'over', a: 10, px: 55, st: 'open' } } },
  activity: { g1: { b1: { n: 'Ada', label: 'Over 69.5' } } }
});
if (oneBoard.people[0].net !== 0 || oneBoard.people[0].cash !== 200 || oneBoard.payments.length) throw new Error('one sided board ' + JSON.stringify(oneBoard));

const short = S.settleMarket({ status: 'settled', result: 'o0' }, {
  a: { line: '0', side: 'o0', a: 20, px: 50, uid: 'ada' },
  b: { line: '0', side: 'o1', a: 10, px: 50, uid: 'bea' }
}, 0);
if (short.pay.find(x => x.uid === 'ada').paid !== 30 || short.pay.find(x => x.uid === 'bea').paid !== 0) throw new Error('short ' + JSON.stringify(short.pay));

const push = S.settleMarket({ status: 'settled', result: { push: true } }, {
  a: { line: '0', side: 'o0', a: 10, px: 50, uid: 'ada' },
  b: { line: '0', side: 'o1', a: 10, px: 50, uid: 'bea' }
}, 0);
if (push.state !== 'refund' || push.pay.some(x => x.paid !== 10)) throw new Error('push ' + JSON.stringify(push));

const split = S.settleMarket({ status: 'settled', result: { winners: ['o0', 'o1'], deadheat: true } }, {
  a: { line: '0', side: 'o0', a: 10, px: 50, uid: 'ada' },
  b: { line: '0', side: 'o1', a: 10, px: 50, uid: 'bea' },
  c: { line: '0', side: 'o2', a: 20, px: 50, uid: 'cam' }
}, 0);
if (split.pay.find(x => x.uid === 'ada').paid !== 15 || split.pay.find(x => x.uid === 'bea').paid !== 15 || split.pay.find(x => x.uid === 'cam').paid !== 10) throw new Error('deadheat split ' + JSON.stringify(split.pay));

console.log('settle math ok', done.payments, names.join(','));
