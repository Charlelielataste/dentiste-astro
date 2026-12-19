export interface OpeningHours {
  /** Displayed label. */
  days: string;
  /** 0 = Sunday … 6 = Saturday. */
  weekdays: number[];
  /** 24-hour "H:MM", Paris time. */
  opens: string;
  closes: string;
}

const DAY_NAMES = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const DAY_MS = 86_400_000;

const toMinutes = (time: string) => {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
};

/** "9:30" → "9h30" */
export const formatTime = (time: string) => time.replace(':', 'h');

/** Easter Sunday (Gregorian calendar), as a UTC timestamp. */
function easter(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const e = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - d - (c % 4)) % 7;
  const f = d + e - 7 * Math.floor((a + 11 * d + 22 * e) / 451) + 114;
  return Date.UTC(year, Math.floor(f / 31) - 1, (f % 31) + 1);
}

/** French public holidays; `day` is a UTC midnight timestamp. */
function isPublicHoliday(day: number) {
  const date = new Date(day);
  const fixed = ['1-1', '5-1', '5-8', '7-14', '8-15', '11-1', '11-11', '12-25'];
  if (fixed.includes(`${date.getUTCMonth() + 1}-${date.getUTCDate()}`)) return true;
  // Easter Monday, Ascension Day, Whit Monday
  return [1, 39, 50].includes((day - easter(date.getUTCFullYear())) / DAY_MS);
}

/** Opening status in Paris time, whatever the visitor's time zone. */
export function getOpeningStatus(hours: OpeningHours[], now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Paris',
    year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
  }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value);
  const today = Date.UTC(get('year'), get('month') - 1, get('day'));
  const minutes = get('hour') * 60 + get('minute');

  for (let offset = 0; offset < 15; offset++) {
    const day = today + offset * DAY_MS;
    const weekday = new Date(day).getUTCDay();
    const slot = !isPublicHoliday(day) && hours.find((h) => h.weekdays.includes(weekday));
    if (!slot) continue;
    if (offset === 0) {
      if (minutes >= toMinutes(slot.closes)) continue;
      if (minutes >= toMinutes(slot.opens)) return { isOpen: true, detail: `Jusqu'à ${formatTime(slot.closes)}` };
    }
    const when = offset === 0 ? "aujourd'hui" : offset === 1 ? 'demain' : DAY_NAMES[weekday];
    return { isOpen: false, detail: `Ouvre ${when} à ${formatTime(slot.opens)}` };
  }
  return { isOpen: false, detail: '' };
}
