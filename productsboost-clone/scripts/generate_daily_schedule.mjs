import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  selectDiverseBatch,
  writeRealToolsDataTs,
} from './daily_add_tools.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const LIVE_JSON_PATH = path.join(ROOT_DIR, 'public', 'data', 'altern_tools.json');
const DROPS_JSON_PATH = path.join(ROOT_DIR, 'public', 'data', 'daily_drops.json');
const QUEUE_JSON_PATH = path.join(__dirname, 'tools_queue.json');

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

const existingLive = JSON.parse(fs.readFileSync(LIVE_JSON_PATH, 'utf8'));
const existingDrops = fs.existsSync(DROPS_JSON_PATH)
  ? JSON.parse(fs.readFileSync(DROPS_JSON_PATH, 'utf8'))
  : [];
const existingQueue = fs.existsSync(QUEUE_JSON_PATH)
  ? JSON.parse(fs.readFileSync(QUEUE_JSON_PATH, 'utf8'))
  : [];

// Deduplicate pool while preserving current live tools at base
const seenIds = new Set();
const seenSlugs = new Set();
const seenDomains = new Set();

const baseLive = [];
for (const item of existingLive) {
  const id = String(item.id || '').toLowerCase();
  const slug = String(item.slug || '').toLowerCase();
  const domain = String(item.domain || '').toLowerCase();
  if (id) seenIds.add(id);
  if (slug) seenSlugs.add(slug);
  if (domain) seenDomains.add(domain);
  baseLive.push(item);
}

let pool = [];
for (const item of [...existingDrops, ...existingQueue]) {
  const id = String(item.id || '').toLowerCase();
  const slug = String(item.slug || '').toLowerCase();
  const domain = String(item.domain || '').toLowerCase();
  if ((id && seenIds.has(id)) || (slug && seenSlugs.has(slug)) || (domain && seenDomains.has(domain))) {
    continue;
  }
  if (id) seenIds.add(id);
  if (slug) seenSlugs.add(slug);
  if (domain) seenDomains.add(domain);
  pool.push(item);
}

// Release 2026-12-06 (+30) and 2026-12-07 (+30) directly into active live tools (210 total today)
const { selected: batchDec06, remaining: afterDec06 } = selectDiverseBatch(
  pool,
  30,
  '2026-12-06'
);
const { selected: batchDec07, remaining: futurePool } = selectDiverseBatch(
  afterDec06,
  30,
  '2026-12-07'
);

const nextLive = [...batchDec07, ...batchDec06, ...baseLive];

// Pre-schedule ALL remaining tools from 2026-12-08 onward (+30 diverse tools/day)
let rem = futurePool;
let dayOffset = 0;
const scheduledDrops = [];
const startDate = '2026-12-08';

while (rem.length > 0) {
  const releaseDate = addDays(startDate, dayOffset);
  const { selected, remaining } = selectDiverseBatch(rem, 30, releaseDate);
  if (selected.length === 0) break;
  scheduledDrops.push(...selected);
  rem = remaining;
  dayOffset++;
}

fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(nextLive));
fs.writeFileSync(DROPS_JSON_PATH, JSON.stringify(scheduledDrops));
fs.writeFileSync(QUEUE_JSON_PATH, JSON.stringify(scheduledDrops));
writeRealToolsDataTs(nextLive);

console.log(
  JSON.stringify(
    {
      liveTotalToday: nextLive.length,
      dec06Added: batchDec06.length,
      dec07Added: batchDec07.length,
      dec07UniqueCategories: new Set(batchDec07.map((t) => t.category)).size,
      futureDropsTotal: scheduledDrops.length,
      futureDaysScheduled: dayOffset,
      firstFutureDate: startDate,
      lastFutureDate: addDays(startDate, Math.max(0, dayOffset - 1)),
    },
    null,
    2
  )
);
