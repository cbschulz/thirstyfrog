import { readFileSync } from 'fs';
import { createContext, runInContext } from 'vm';

const sandbox = createContext({});
sandbox.globalThis = sandbox;
runInContext(readFileSync(new URL('../../golf/settle.js', import.meta.url), 'utf8'), sandbox);
runInContext(readFileSync(new URL('./payout.js', import.meta.url), 'utf8'), sandbox);
const P = sandbox.BigFourPayout;

const line = { status: 'settled', result: 'o0', title: 'Championship winner' };
const one = P.settleMarket(line, { a: { line: '0', side: 'o0', a: 10, px: 74, uid: 'ada' } }, 0);
if (one.state !== 'refund' || one.reason !== 'one-sided' || one.pay[0].paid !== 10) throw new Error('one sided ' + JSON.stringify(one));

const covered = P.settleMarket(line, {
  a: { line: '0', side: 'o0', a: 10, px: 50, uid: 'ada' },
  b: { line: '0', side: 'o1', a: 20, px: 50, uid: 'bea' }
}, 0);
const ada = covered.pay.find(p => p.uid === 'ada');
const bea = covered.pay.find(p => p.uid === 'bea');
if (ada.paid !== 20 || bea.paid !== 10) throw new Error('covered ' + JSON.stringify(covered.pay));

const short = P.settleMarket(line, {
  a: { line: '0', side: 'o0', a: 20, px: 50, uid: 'ada' },
  b: { line: '0', side: 'o1', a: 10, px: 50, uid: 'bea' }
}, 0);
const ada2 = short.pay.find(p => p.uid === 'ada');
const bea2 = short.pay.find(p => p.uid === 'bea');
if (ada2.paid !== 30 || bea2.paid !== 0) throw new Error('prorata ' + JSON.stringify(short.pay));

const multi = P.settleMarket({ status: 'settled', result: 'o0' }, {
  a: { line: '0', side: 'o0', a: 10, px: 40, uid: 'ada' },
  b: { line: '0', side: 'o2', a: 10, px: 20, uid: 'bea' }
}, 0);
if (multi.state !== 'settled') throw new Error('two outcomes should settle');
console.log('payout ok');
