import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function computeSeededStats(item, idx, isDrop = false) {
  const id = String(item.id || item.slug || idx);
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 33 + id.charCodeAt(i)) % 100000;
  }
  const boostedBonus = item.boosted ? 42 : 0;
  const verifiedBonus = item.verified ? 14 : 0;
  const rankBonus = !isDrop && idx < 30 ? Math.max(6, 38 - idx) : 0;
  const base = isDrop ? 12 + (hash % 54) : 18 + (hash % 68);
  const votes = Math.max(Number(item.votes || 0), base + boostedBonus + verifiedBonus + rankBonus);
  const visits = Math.max(Number(item.visits || 0), votes * 3 + (hash % 75) + 12);
  return { votes, visits };
}

// 1. Update altern_tools.json
const alternPath = path.join(rootDir, 'public', 'data', 'altern_tools.json');
const altern = JSON.parse(fs.readFileSync(alternPath, 'utf8'));
const seededMap = new Map();
const updatedAltern = altern.map((item, idx) => {
  const stats = computeSeededStats(item, idx, false);
  seededMap.set(item.id, stats);
  return { ...item, ...stats };
});
fs.writeFileSync(alternPath, JSON.stringify(updatedAltern, null, 2));

// 2. Update daily_drops.json
const dropsPath = path.join(rootDir, 'public', 'data', 'daily_drops.json');
const drops = JSON.parse(fs.readFileSync(dropsPath, 'utf8'));
const updatedDrops = drops.map((item, idx) => {
  const stats = computeSeededStats(item, idx, true);
  return { ...item, ...stats };
});
fs.writeFileSync(dropsPath, JSON.stringify(updatedDrops));

// 3. Update src/data/realToolsData.ts (first 60 tools)
const realTsPath = path.join(rootDir, 'src', 'data', 'realToolsData.ts');
const tsRaw = fs.readFileSync(realTsPath, 'utf8');
const marker = 'export const REAL_TOOLS_DATA: LaunchProduct[] = ';
const markerIdx = tsRaw.indexOf(marker);
if (markerIdx !== -1) {
  const header = tsRaw.slice(0, markerIdx + marker.length);
  const jsonPart = tsRaw.slice(markerIdx + marker.length).replace(/;\s*$/, '');
  const realArr = JSON.parse(jsonPart);
  const updatedReal = realArr.map((item, idx) => {
    const stats = seededMap.get(item.id) || computeSeededStats(item, idx, false);
    return { ...item, ...stats };
  });
  fs.writeFileSync(realTsPath, `${header}${JSON.stringify(updatedReal, null, 2)};\n`);
}

console.log(`Seeded votes for ${updatedAltern.length} altern_tools, ${updatedDrops.length} daily_drops, and realToolsData.ts!`);
