// Run with: node test.js
const H = require('./hijri-core.js');
let fail = 0;
function eq(name, got, want) { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : ' got ' + JSON.stringify(got))); }

eq('1 Muharram 1300 = 12 Nov 1882', H.daysToG(H.hToDays(1300, 1, 1)), { y: 1882, m: 11, d: 12 });
eq('1 Ramadan 1447 = 18 Feb 2026', H.daysToG(H.hToDays(1447, 9, 1)), { y: 2026, m: 2, d: 18 });
eq('1 Muharram 1448 = 16 Jun 2026', H.daysToG(H.hToDays(1448, 1, 1)), { y: 2026, m: 6, d: 16 });
eq('13 Dec 2026 = 4 Rajab 1448', H.daysToH(H.gToDays(2026, 12, 13)), { y: 1448, m: 7, d: 4 });
eq('Last day = 27 Nov 2076', H.daysToG(H.LAST_DAY), { y: 2076, m: 11, d: 27 });
eq('Out of range returns null', H.daysToH(H.gToDays(1800, 1, 1)), null);
eq('Invalid Hijri day returns null', H.hToDays(1447, 9, 31), null);

// Round trip over every day in the table, and month lengths are 29 or 30
let rt = true, len = true;
for (let n = H.FIRST_DAY; n <= H.LAST_DAY; n++) { const h = H.daysToH(n); if (H.hToDays(h.y, h.m, h.d) !== n) { rt = false; break; } }
for (let y = H.FIRST_YEAR; y <= H.LAST_YEAR; y++) for (let m = 1; m <= 12; m++) { const L = H.hMonthLength(y, m); if (L !== 29 && L !== 30) len = false; }
eq('Round trip for all ' + (H.LAST_DAY - H.FIRST_DAY + 1) + ' days', rt, true);
eq('Every month has 29 or 30 days', len, true);
eq('English format', H.formatH({ y: 1448, m: 9, d: 1 }), '1 Ramadan 1448 AH');

console.log(fail ? fail + ' test(s) failed' : 'All tests passed');
process.exit(fail ? 1 : 0);
