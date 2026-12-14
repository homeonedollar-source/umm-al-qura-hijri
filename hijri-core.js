// Home One Dollar: Umm al-Qura (Saudi Arabia) Hijri calendar, 1300-1499 AH (12 Nov 1882 - 2076).
// Month lengths from the Umm al-Qura tables (KACST): one 12-bit number per Hijri year, bit n set = month n+1 has 30 days.
// Works the same in every browser, no network. Used by the Hijri Date Converter and the homepage date bar.
(function (root) {
  'use strict';
  var FIRST_YEAR = 1300, EPOCH = -31826;   // 1 Muharram 1300 = 12 Nov 1882, as days since 1 Jan 1970 (UTC)
  var BITS = '555,2ab,937,2b6,576,36c,b55,aaa,956,49e,95d,2ba,5b5,3aa,b4b,a96,52e,2ad,56d,b5a,752,f25,e8a,d16,a56,ab5,6b4,da9,b92,b25,64b,a9b,35a,6d9,5d4,da5,d4a,a95,536,975,2f4,6e9,6d4,6a9,535,25d,4bd,9ba,3b4,b69,b2a,a55,4ad,a5d,2da,6d9,eaa,e94,d2a,c56,4ae,a6d,56a,d55,d4a,a93,52b,a5b,53a,6b5,ea9,d52,d29,a55,4ad,56d,aea,6e4,ed1,da2,aaa,95a,2da,5b9,bb2,764,6c9,555,2ab,4db,aba,5b4,da9,d52,aa5,92d,26d,8ed,2da,ad5,aa5,a4b,497,937,2b6,975,d69,d52,c95,92b,25b,4db,9d5,5d2,da5,d4a,a95,54d,aad,3aa,bd2,bc4,b89,a95,52d,5ad,b6a,6d4,dc9,d92,aa6,956,2ae,56d,36a,b55,aaa,94d,49d,95d,2ba,5b5,5aa,d55,a9a,92e,26e,55d,ada,6d4,6a5,b27,a4d,4ad,56d,b5a,754,f49,e92,d26,a56,356,6b5,baa,b92,b25,68b,a9b,55a,ada,5b4,da9,b52,a9a,536,276,575,af2,6d4,6a9,555,2ad,4bd,9ba,574,b69,b52,a95,52d,a5d,4da,ad9,6b2,e95,e2a,c96,92e,aad,56a,d65'.split(',');
  var START = [], i, d = EPOCH;
  for (i = 0; i < BITS.length * 12; i++) { START.push(d); d += (parseInt(BITS[Math.floor(i / 12)], 16) >> (i % 12)) & 1 ? 30 : 29; }
  var END = d;                               // first day after the table
  var LAST_YEAR = FIRST_YEAR + BITS.length - 1;
  var EN = ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Jumada al-Ula', 'Jumada al-Akhirah', 'Rajab', "Sha'ban", 'Ramadan', 'Shawwal', "Dhu al-Qa'dah", 'Dhu al-Hijjah'];
  var AR = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var G_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var G_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var W_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  var W_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

  function gToDays(y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); }
  function daysToG(n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; }
  function weekday(n) { return ((n % 7) + 11) % 7; }   // 1 Jan 1970 was a Thursday (4)
  function inRange(n) { return n >= EPOCH && n < END; }
  function daysToH(n) {
    if (!inRange(n)) return null;
    var lo = 0, hi = START.length - 1;
    while (lo < hi) { var mid = (lo + hi + 1) >> 1; if (START[mid] <= n) lo = mid; else hi = mid - 1; }
    return { y: FIRST_YEAR + Math.floor(lo / 12), m: lo % 12 + 1, d: n - START[lo] + 1 };
  }
  function hMonthLength(y, m) {
    var k = (y - FIRST_YEAR) * 12 + m - 1;
    if (k < 0 || k >= START.length) return 0;
    return (k + 1 < START.length ? START[k + 1] : END) - START[k];
  }
  function hToDays(y, m, d) {
    var len = hMonthLength(y, m);
    if (!len || d < 1 || d > len) return null;
    return START[(y - FIRST_YEAR) * 12 + m - 1] + d - 1;
  }
  function gMonthLength(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }
  function todayDays() { var t = new Date(); return gToDays(t.getFullYear(), t.getMonth() + 1, t.getDate()); }   // the visitor's own calendar day
  var arDigits = function (s) { return String(s).replace(/[0-9]/g, function (c) { return '٠١٢٣٤٥٦٧٨٩'[c]; }); };

  var api = {
    FIRST_YEAR: FIRST_YEAR, LAST_YEAR: LAST_YEAR, FIRST_DAY: EPOCH, LAST_DAY: END - 1,
    gToDays: gToDays, daysToG: daysToG, daysToH: daysToH, hToDays: hToDays, weekday: weekday,
    hMonthLength: hMonthLength, gMonthLength: gMonthLength, todayDays: todayDays, inRange: inRange,
    names: { hEn: EN, hAr: AR, gEn: G_EN, gAr: G_AR, wEn: W_EN, wAr: W_AR }, arDigits: arDigits,
    formatH: function (h, ar) { return ar ? arDigits(h.d) + ' ' + AR[h.m - 1] + ' ' + arDigits(h.y) + ' هـ' : h.d + ' ' + EN[h.m - 1] + ' ' + h.y + ' AH'; },
    formatG: function (g, ar) { return ar ? arDigits(g.d) + ' ' + G_AR[g.m - 1] + ' ' + arDigits(g.y) + ' م' : g.d + ' ' + G_EN[g.m - 1] + ' ' + g.y; }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.HodHijri = api;
})(typeof window !== 'undefined' ? window : this);
