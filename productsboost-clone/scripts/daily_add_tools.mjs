import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const LIVE_JSON_PATH = path.join(ROOT_DIR, 'public', 'data', 'altern_tools.json');
const DROPS_JSON_PATH = path.join(ROOT_DIR, 'public', 'data', 'daily_drops.json');
const QUEUE_JSON_PATH = path.join(__dirname, 'tools_queue.json');
const REAL_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'realToolsData.ts');

export function getTodayDateIST() {
  const istMs = Date.now() + 5.5 * 60 * 60 * 1000;
  return new Date(istMs).toISOString().slice(0, 10);
}

/**
 * Rebuild src/data/realToolsData.ts cleanly from the current live dataset.
 */
export function writeRealToolsDataTs(activeTools) {
  const catCounts = new Map();
  for (const tool of activeTools) {
    const cat = tool.category || 'Others';
    catCounts.set(cat, (catCounts.get(cat) || 0) + 1);
  }
  const sortedCategories = [
    'All',
    ...Array.from(catCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([cat]) => cat),
  ];

  const initialSlice = activeTools.slice(0, Math.min(60, activeTools.length));
  const content = [
    "import { LaunchProduct } from '../types';",
    '',
    `export const TOTAL_ALTERN_COUNT = ${activeTools.length};`,
    '',
    `export const REAL_CATEGORIES: string[] = ${JSON.stringify(sortedCategories, null, 2)};`,
    '',
    `// Initial ${initialSlice.length} tools bundled for instant 0ms first render; remaining tools load from /data/altern_tools.json`,
    `export const REAL_TOOLS_DATA: LaunchProduct[] = ${JSON.stringify(initialSlice, null, 2)};`,
    '',
  ].join('\n');

  fs.writeFileSync(REAL_TS_PATH, content, 'utf8');
}

function makeSeenSets(tools) {
  const seenIds = new Set();
  const seenSlugs = new Set();
  const seenDomains = new Set();
  for (const t of tools) {
    if (t.id) seenIds.add(String(t.id).toLowerCase());
    if (t.slug) seenSlugs.add(String(t.slug).toLowerCase());
    if (t.domain) seenDomains.add(String(t.domain).toLowerCase());
  }
  return { seenIds, seenSlugs, seenDomains };
}

function isDuplicate(tool, seen) {
  if (tool.id && seen.seenIds.has(String(tool.id).toLowerCase())) return true;
  if (tool.slug && seen.seenSlugs.has(String(tool.slug).toLowerCase())) return true;
  if (tool.domain && seen.seenDomains.has(String(tool.domain).toLowerCase())) return true;
  return false;
}

function markSeen(tool, seen) {
  if (tool.id) seen.seenIds.add(String(tool.id).toLowerCase());
  if (tool.slug) seen.seenSlugs.add(String(tool.slug).toLowerCase());
  if (tool.domain) seen.seenDomains.add(String(tool.domain).toLowerCase());
}

/**
 * Select `count` tools distributed round-robin across different categories
 * so no daily batch is dominated by a single category.
 */
export function selectDiverseBatch(candidates, count, launchedAt) {
  const buckets = new Map();
  for (const item of candidates) {
    const cat = item.category || 'Others';
    if (!buckets.has(cat)) buckets.set(cat, []);
    buckets.get(cat).push(item);
  }

  // Order categories by largest remaining pool first so each daily batch spans maximum variety
  const catOrder = Array.from(buckets.keys()).sort(
    (a, b) => buckets.get(b).length - buckets.get(a).length
  );

  const selected = [];
  const selectedIds = new Set();

  let addedInPass = true;
  while (selected.length < count && addedInPass) {
    addedInPass = false;
    for (const cat of catOrder) {
      if (selected.length >= count) break;
      const list = buckets.get(cat);
      if (list && list.length > 0) {
        const nextItem = list.shift();
        selected.push({ ...nextItem, launchedAt });
        selectedIds.add(nextItem.id);
        addedInPass = true;
      }
    }
  }

  const remaining = candidates.filter((item) => !selectedIds.has(item.id));
  return { selected, remaining };
}

/**
 * Water-filling per-category selector:
 * - If `onlyNewCategories` is true, picks 1 tool from each category not yet present in `activeTools`.
 * - Otherwise, finds the highest per-category live count (`maxCount`) and adds 1 tool to every
 *   queued category below `maxCount` until all categories match; once equalized, adds 1 tool
 *   from every category that still has queued tools.
 */
export function selectBalancedCategoryBatch(
  activeTools,
  candidates,
  launchedAt,
  { onlyNewCategories = false } = {}
) {
  const liveCounts = new Map();
  for (const item of activeTools) {
    const cat = item.category || 'Others';
    liveCounts.set(cat, (liveCounts.get(cat) || 0) + 1);
  }

  const buckets = new Map();
  for (const item of candidates) {
    const cat = item.category || 'Others';
    if (!buckets.has(cat)) buckets.set(cat, []);
    buckets.get(cat).push(item);
  }

  let chosenCats = [];
  if (onlyNewCategories) {
    for (const [cat, list] of buckets.entries()) {
      if ((liveCounts.get(cat) || 0) === 0 && list.length > 0) {
        chosenCats.push(cat);
      }
    }
  } else {
    let maxCount = 0;
    for (const count of liveCounts.values()) {
      if (count > maxCount) maxCount = count;
    }
    const belowMax = [];
    const anyAvailable = [];
    for (const [cat, list] of buckets.entries()) {
      if (!list || list.length === 0) continue;
      anyAvailable.push(cat);
      if ((liveCounts.get(cat) || 0) < maxCount) {
        belowMax.push(cat);
      }
    }
    chosenCats = belowMax.length > 0 ? belowMax : anyAvailable;
  }

  const selected = [];
  const selectedIds = new Set();
  for (const cat of chosenCats) {
    const list = buckets.get(cat);
    if (list && list.length > 0) {
      const nextItem = list.shift();
      selected.push({ ...nextItem, launchedAt });
      selectedIds.add(nextItem.id);
    }
  }

  const remaining = candidates.filter((item) => !selectedIds.has(item.id));
  return { selected, remaining };
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const forceRun = args.includes('--force');
  const initArg = args.find((a) => a.startsWith('--init='));
  const countArg = args.find((a) => a.startsWith('--count='));
  const dailyCount = countArg ? Math.max(1, parseInt(countArg.split('=')[1], 10) || 30) : 30;

  if (!fs.existsSync(LIVE_JSON_PATH)) {
    throw new Error(`Missing live tools JSON at ${LIVE_JSON_PATH}`);
  }

  const activeTools = JSON.parse(fs.readFileSync(LIVE_JSON_PATH, 'utf8'));
  const scheduledDrops = fs.existsSync(DROPS_JSON_PATH)
    ? JSON.parse(fs.readFileSync(DROPS_JSON_PATH, 'utf8'))
    : [];

  if (initArg) {
    const keepCount = Math.max(1, parseInt(initArg.split('=')[1], 10) || 120);
    const existingQueue = fs.existsSync(QUEUE_JSON_PATH)
      ? JSON.parse(fs.readFileSync(QUEUE_JSON_PATH, 'utf8'))
      : [];
    const combined = [...activeTools, ...existingQueue];
    const deduped = [];
    const seenInit = makeSeenSets([]);
    for (const item of combined) {
      if (!isDuplicate(item, seenInit)) {
        markSeen(item, seenInit);
        deduped.push(item);
      }
    }
    const nextLive = deduped.slice(0, keepCount);
    const nextQueue = deduped.slice(keepCount);
    fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(nextLive));
    fs.writeFileSync(QUEUE_JSON_PATH, JSON.stringify(nextQueue));
    writeRealToolsDataTs(nextLive);
    console.log(
      JSON.stringify(
        {
          initialized: true,
          liveCount: nextLive.length,
          queuedCount: nextQueue.length,
        },
        null,
        2
      )
    );
    return;
  }

  const queueTools = fs.existsSync(QUEUE_JSON_PATH)
    ? JSON.parse(fs.readFileSync(QUEUE_JSON_PATH, 'utf8'))
    : [];

  const seen = makeSeenSets(activeTools);
  const todayStr = getTodayDateIST();

  // 1) Prefer due pre-scheduled drops (launchedAt <= todayIST) so Git matches frontend runtime drops 1:1
  const dueDrops = [];
  const futureDrops = [];
  for (const item of scheduledDrops) {
    if (item.launchedAt && item.launchedAt <= todayStr) {
      if (!isDuplicate(item, seen)) {
        markSeen(item, seen);
        dueDrops.push(item);
      }
    } else {
      futureDrops.push(item);
    }
  }

  let selected = [];
  let remainingDrops = futureDrops;
  let remainingQueue = queueTools;

  if (dueDrops.length > 0) {
    selected = dueDrops.sort((a, b) => (b.launchedAt || '').localeCompare(a.launchedAt || ''));
    const promotedSeen = makeSeenSets([...activeTools, ...selected]);
    remainingQueue = queueTools.filter((item) => !isDuplicate(item, promotedSeen));
  } else {
    const alreadyAddedToday = activeTools.some(
      (item) => item.launchedAt && item.launchedAt >= todayStr
    );
    if (alreadyAddedToday && !forceRun) {
      console.log(
        JSON.stringify(
          {
            skipped: true,
            reason: `Daily batch for ${todayStr} IST already live in altern_tools.json`,
            liveCount: activeTools.length,
            remainingDropsCount: scheduledDrops.length,
          },
          null,
          2
        )
      );
      return;
    }

    if (scheduledDrops.length > 0 && !forceRun) {
      console.log(
        JSON.stringify(
          {
            skipped: true,
            reason: `No drops due on ${todayStr} IST; future schedule intact`,
            liveCount: activeTools.length,
            remainingDropsCount: scheduledDrops.length,
          },
          null,
          2
        )
      );
      return;
    }

    // 2) Fallback to balanced 1-per-category selection from tools_queue.json once pre-scheduled drops finish
    const uniqueCandidates = [];
    for (const item of queueTools) {
      if (!isDuplicate(item, seen)) {
        markSeen(item, seen);
        uniqueCandidates.push(item);
      }
    }

    const batch = selectBalancedCategoryBatch(activeTools, uniqueCandidates, todayStr);
    selected = batch.selected;
    remainingQueue = batch.remaining;
    const promotedSeen = makeSeenSets([...activeTools, ...selected]);
    remainingDrops = scheduledDrops.filter((item) => !isDuplicate(item, promotedSeen));
  }

  if (selected.length === 0) {
    console.log('No new non-duplicate tools available to add today.');
    return;
  }

  const nextActive = [...selected, ...activeTools];

  if (dryRun) {
    const selectedCats = Array.from(new Set(selected.map((t) => t.category)));
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          source: dueDrops.length > 0 ? 'daily_drops' : 'tools_queue',
          todayIST: todayStr,
          addedToday: selected.length,
          uniqueCategoriesAdded: selectedCats.length,
          firstAdded: selected[0]?.name,
          lastAdded: selected[selected.length - 1]?.name,
          previousLiveCount: activeTools.length,
          newLiveCount: nextActive.length,
          remainingDropsCount: remainingDrops.length,
          remainingQueueCount: remainingQueue.length,
        },
        null,
        2
      )
    );
    return;
  }

  fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(nextActive));
  fs.writeFileSync(DROPS_JSON_PATH, JSON.stringify(remainingDrops));
  fs.writeFileSync(QUEUE_JSON_PATH, JSON.stringify(remainingQueue));
  writeRealToolsDataTs(nextActive);

  console.log(
    JSON.stringify(
      {
        dryRun: false,
        source: dueDrops.length > 0 ? 'daily_drops' : 'tools_queue',
        todayIST: todayStr,
        addedToday: selected.length,
        previousLiveCount: activeTools.length,
        newLiveCount: nextActive.length,
        remainingDropsCount: remainingDrops.length,
        remainingQueueCount: remainingQueue.length,
      },
      null,
      2
    )
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
