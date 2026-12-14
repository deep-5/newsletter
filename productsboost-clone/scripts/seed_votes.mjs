import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function hashId(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 33 + str.charCodeAt(i)) % 100000;
  }
  return h;
}

function computeStats(item, idx, isDrop = false) {
  const id = String(item.id || item.slug || idx);
  const h = hashId(id);

  // Upvotes: 10 to 15 across tools (14-15 for boosted/top, 10-14 for others)
  let votes = 10 + (h % 5); // 10..14
  if (item.boosted || (!isDrop && idx < 10)) {
    votes = 14 + (h % 2); // 14..15
  } else if (item.verified) {
    votes = 12 + (h % 4); // 12..15
  }

  // Outbound visits: 5-8 for live altern_tools/verified, 4-7 for drops -> ~1,900 total across ~310 live tools (<= 2,000)
  const visits = item.boosted
    ? 8 + (h % 3) // 8..10
    : isDrop
      ? 4 + (h % 4) // 4..7
      : 5 + (h % 4); // 5..8

  return { votes, visits };
}

// 1. Update altern_tools.json
const alternPath = path.join(rootDir, 'public', 'data', 'altern_tools.json');
const altern = JSON.parse(fs.readFileSync(alternPath, 'utf8'));
const seededMap = new Map();
const updatedAltern = altern.map((item, idx) => {
  const stats = computeStats(item, idx, false);
  seededMap.set(item.id, stats);
  return { ...item, ...stats };
});
fs.writeFileSync(alternPath, JSON.stringify(updatedAltern, null, 2));

// 2. Update daily_drops.json
const dropsPath = path.join(rootDir, 'public', 'data', 'daily_drops.json');
const drops = JSON.parse(fs.readFileSync(dropsPath, 'utf8'));
const updatedDrops = drops.map((item, idx) => {
  const stats = computeStats(item, idx, true);
  return { ...item, ...stats };
});
fs.writeFileSync(dropsPath, JSON.stringify(updatedDrops));

// 3. Update src/data/realToolsData.ts
const realTsPath = path.join(rootDir, 'src', 'data', 'realToolsData.ts');
const tsRaw = fs.readFileSync(realTsPath, 'utf8');
const marker = 'export const REAL_TOOLS_DATA: LaunchProduct[] = ';
const markerIdx = tsRaw.indexOf(marker);
if (markerIdx !== -1) {
  const header = tsRaw.slice(0, markerIdx + marker.length);
  const jsonPart = tsRaw.slice(markerIdx + marker.length).replace(/;\s*$/, '');
  const realArr = JSON.parse(jsonPart);
  const updatedReal = realArr.map((item, idx) => {
    const stats = seededMap.get(item.id) || computeStats(item, idx, false);
    return { ...item, ...stats };
  });
  fs.writeFileSync(realTsPath, `${header}${JSON.stringify(updatedReal, null, 2)};\n`);
}

const todayLiveDrops = updatedDrops.filter((d) => d.launchedAt <= '2026-12-14');
const allLive = [...updatedAltern, ...todayLiveDrops];
const sumVotes = allLive.reduce((s, x) => s + x.votes, 0);
const sumVisits = allLive.reduce((s, x) => s + x.visits, 0);
console.log(`Updated ${updatedAltern.length} altern_tools + ${updatedDrops.length} daily_drops.`);
console.log(`Live tools (${allLive.length}): totalVotes=${sumVotes}, totalVisits=${sumVisits}`);
