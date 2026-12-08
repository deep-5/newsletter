import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  getTodayDateIST,
  selectBalancedCategoryBatch,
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

const pool = [];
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

const todayIST = getTodayDateIST();

// Step 1 (Today): Add 1 tool ONLY from each NEW category (0 live tools so far)
const { selected: newCatToday, remaining: afterToday } = selectBalancedCategoryBatch(
  baseLive,
  pool,
  todayIST,
  { onlyNewCategories: true }
);

const nextLive = [...newCatToday, ...baseLive];

// Step 2 (Tomorrow onward): Water-fill lower categories up to max, then +1/category across all categories
let rem = afterToday;
let virtualLive = [...nextLive];
let dayOffset = 1;
const scheduledDrops = [];

while (rem.length > 0) {
  const releaseDate = addDays(todayIST, dayOffset);
  const { selected, remaining } = selectBalancedCategoryBatch(virtualLive, rem, releaseDate);
  if (selected.length === 0) break;
  scheduledDrops.push(...selected);
  virtualLive.push(...selected);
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
      todayIST,
      liveBefore: baseLive.length,
      addedNewCategoriesToday: newCatToday.length,
      liveTotalToday: nextLive.length,
      liveUniqueCategories: new Set(nextLive.map((t) => t.category)).size,
      futureDropsTotal: scheduledDrops.length,
      futureDaysScheduled: dayOffset - 1,
      firstFutureDate: addDays(todayIST, 1),
      lastFutureDate: addDays(todayIST, Math.max(1, dayOffset - 1)),
    },
    null,
    2
  )
);
