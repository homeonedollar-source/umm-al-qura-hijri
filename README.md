# Umm al-Qura Hijri ↔ Gregorian converter (JavaScript)

A tiny (under 5 KB), dependency-free JavaScript library that converts dates between the **Umm al-Qura Hijri calendar** (the official calendar of Saudi Arabia) and the **Gregorian calendar**, for every day from **1 Muharram 1300 AH (12 November 1882)** to **30 Dhu al-Hijjah 1499 AH (27 November 2076)**.

- Works in the browser and in Node.js
- No network calls, no dependencies
- English and Arabic month and weekday names, Arabic-Indic digits
- Tested on all 70,874 days in the range

**Try it without code:** [Hijri Date Converter on homeonedollar.com](https://homeonedollar.com/hijri-date-converter.html) uses this exact file.

## Install

Copy `hijri-core.js` into your project. There is nothing else to install.

**Browser**

```html
<script src="hijri-core.js"></script>
<script>
  var H = window.HodHijri;
  var today = H.daysToH(H.todayDays());
  console.log(H.formatH(today));        // e.g. "4 Rajab 1448 AH"
  console.log(H.formatH(today, true));  // e.g. "٤ رجب ١٤٤٨ هـ"
</script>
```

**Node.js**

```js
const H = require('./hijri-core.js');

// Hijri -> Gregorian
const g = H.daysToG(H.hToDays(1448, 9, 1));   // 1 Ramadan 1448
console.log(H.formatG(g));                     // "8 February 2027"

// Gregorian -> Hijri
const h = H.daysToH(H.gToDays(2026, 12, 13));
console.log(H.formatH(h));                     // "4 Rajab 1448 AH"
```

## API

Dates are passed around as a **day number** (days since 1 January 1970, UTC), which makes conversion and date arithmetic simple.

| Function | Returns |
|---|---|
| `gToDays(y, m, d)` | Day number for a Gregorian date |
| `daysToG(n)` | `{ y, m, d }` Gregorian date |
| `hToDays(y, m, d)` | Day number for a Hijri date, or `null` if the date does not exist or is out of range |
| `daysToH(n)` | `{ y, m, d }` Hijri date, or `null` if out of range |
| `weekday(n)` | 0 = Sunday … 6 = Saturday |
| `hMonthLength(y, m)` | 29 or 30 (0 if out of range) |
| `gMonthLength(y, m)` | Days in a Gregorian month |
| `todayDays()` | Day number for today in the visitor's own time zone |
| `inRange(n)` | `true` if the day is covered by the table |
| `formatH(h, ar)` / `formatG(g, ar)` | Readable date in English, or Arabic when `ar` is `true` |
| `names` | `hEn`, `hAr`, `gEn`, `gAr`, `wEn`, `wAr` name lists |
| `FIRST_YEAR`, `LAST_YEAR`, `FIRST_DAY`, `LAST_DAY` | Range of the table |

## Data source

Month lengths come from the published Umm al-Qura calendar tables (King Abdulaziz City for Science and Technology, KACST), stored as one 12-bit number per Hijri year.

Umm al-Qura is a calculated calendar. The dates Saudi Arabia announces for Ramadan, Eid al-Fitr and Eid al-Adha follow the official moon sighting and can differ by one day. Other countries may use other Hijri calendars.

The full day-by-day table is also available as a CSV dataset on Kaggle: [Umm al-Qura Hijri-Gregorian Calendar 1300-1499 AH](https://www.kaggle.com/datasets/homeonedollar/umm-al-qura-hijri-gregorian-calendar-1300-1499-ah).

## Tests

```
node test.js
```

The tests check known dates (for example 1 Ramadan 1447 = 18 February 2026), a round trip over every day in the range, and that every month has 29 or 30 days.

## License

MIT © [Home One Dollar](https://homeonedollar.com)
