import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const LIVE_JSON_PATH = path.join(ROOT_DIR, 'public', 'data', 'altern_tools.json');
const QUEUE_JSON_PATH = path.join(__dirname, 'tools_queue.json');
const REAL_TS_PATH = path.join(ROOT_DIR, 'src', 'data', 'realToolsData.ts');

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
 * Fallback real-tool fetcher from openalternative.co tool pages once queue is depleted.
 * Only imports verified real tools (never generates placeholder/fake copy).
 */
async function fetchFreshRealTools(neededCount, seen) {
  if (neededCount <= 0) return [];
  const collected = [];
  try {
    const sitemapRes = await fetch('https://openalternative.co/sitemap/tools.xml', {
      headers: { 'User-Agent': 'AIRABoost-DirectorySync/1.0' },
    });
    if (!sitemapRes.ok) return [];
    const xml = await sitemapRes.text();
    const locs = Array.from(xml.matchAll(/<loc>(https:\/\/openalternative\.co\/([^<]+))<\/loc>/g))
      .map((m) => ({ pageUrl: m[1], slug: m[2] }))
      .filter((item) => item.slug && !item.slug.includes('/'));

    for (const candidate of locs) {
      if (collected.length >= neededCount) break;
      const slug = candidate.slug.toLowerCase();
      if (seen.seenSlugs.has(slug) || seen.seenIds.has(`oa-${slug}`)) continue;

      try {
        const res = await fetch(candidate.pageUrl, {
          headers: { 'User-Agent': 'AIRABoost-DirectorySync/1.0' },
        });
        if (!res.ok) continue;
        const html = await res.text();

        const titleMatch = html.match(/<h1[^>]*>([^<]+)<\/h1>/i);
        const descMatch = html.match(/<meta[^>]+name="description"[^>]+content="([^"]+)"/i);
        const siteMatch = html.match(/href="(https?:\/\/(?!openalternative\.co|github\.com)[^"]+)"[^>]*>[^<]*(?:Visit|Website)/i);
        if (!titleMatch || !descMatch || !siteMatch) continue;

        const name = titleMatch[1].trim();
        const tagline = descMatch[1].trim();
        const url = siteMatch[1].split('?')[0];
        let domain = '';
        try {
          domain = new URL(url).hostname.replace(/^www\./, '');
        } catch {
          continue;
        }
        if (!domain || seen.seenDomains.has(domain.toLowerCase())) continue;

        const tool = {
          id: `oa-${slug}`,
          slug,
          name,
          tagline,
          description: tagline,
          category: 'Open Source',
          domain,
          url,
          visits: 0,
          votes: 0,
          makerName: domain,
          makerInitial: name.charAt(0).toUpperCase(),
          makerColor: '#0367FC',
          boosted: false,
          verified: false,
          week: 49,
          year: new Date().getUTCFullYear(),
          logoBg: '#0367FC',
          logoFg: '#FFFFFF',
          logoIcon: name.charAt(0).toUpperCase(),
          launchedAt: new Date().toISOString().slice(0, 10),
          pricing: 'Open Source',
          tags: ['Open Source'],
        };

        markSeen(tool, seen);
        collected.push(tool);
      } catch {
        // skip transient individual page errors
      }
    }
  } catch {
    // ignore network failure cleanly
  }
  return collected;
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const initArg = args.find((a) => a.startsWith('--init='));
  const countArg = args.find((a) => a.startsWith('--count='));
  const dailyCount = countArg ? Math.max(1, parseInt(countArg.split('=')[1], 10) || 30) : 30;

  if (!fs.existsSync(LIVE_JSON_PATH)) {
    throw new Error(`Missing live tools JSON at ${LIVE_JSON_PATH}`);
  }

  const activeTools = JSON.parse(fs.readFileSync(LIVE_JSON_PATH, 'utf8'));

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
  const todayStr = new Date().toISOString().slice(0, 10);

  const selected = [];
  const remainingQueue = [];

  for (const item of queueTools) {
    if (selected.length < dailyCount && !isDuplicate(item, seen)) {
      markSeen(item, seen);
      selected.push({
        ...item,
        launchedAt: todayStr,
      });
    } else if (!isDuplicate(item, seen)) {
      remainingQueue.push(item);
    }
  }

  if (selected.length < dailyCount) {
    const fallbackTools = await fetchFreshRealTools(dailyCount - selected.length, seen);
    selected.push(...fallbackTools);
  }

  if (selected.length === 0) {
    console.log('No new non-duplicate tools available to add today.');
    return;
  }

  const nextActive = [...selected, ...activeTools];

  if (dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          addedToday: selected.length,
          firstAdded: selected[0]?.name,
          lastAdded: selected[selected.length - 1]?.name,
          previousLiveCount: activeTools.length,
          newLiveCount: nextActive.length,
          remainingQueueCount: remainingQueue.length,
        },
        null,
        2
      )
    );
    return;
  }

  fs.writeFileSync(LIVE_JSON_PATH, JSON.stringify(nextActive));
  fs.writeFileSync(QUEUE_JSON_PATH, JSON.stringify(remainingQueue));
  writeRealToolsDataTs(nextActive);

  console.log(
    JSON.stringify(
      {
        dryRun: false,
        addedToday: selected.length,
        previousLiveCount: activeTools.length,
        newLiveCount: nextActive.length,
        remainingQueueCount: remainingQueue.length,
        launchedAt: todayStr,
      },
      null,
      2
    )
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
