import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

const POPULAR_SLUGS = new Set([
  'coderabbit', 'cursor', 'vellum', 'perplexity', 'claude', 'chatgpt',
  'midjourney', 'lovable', 'bolt', 'n8n', 'supabase', 'vercel', 'raycast',
  'notion', 'linear', 'figma', 'runway', 'elevenlabs', 'kling-ai', 'openart',
  'sonarqube', 'wordware', 'obsidian', 'davinci-resolve', 'framer'
]);

function computeStats(item, idx, isDrop = false) {
  const id = String(item.id || item.slug || idx);
  const slug = String(item.slug || '').toLowerCase();
  const h = fnv1a(`${id}:${idx}`);

  const isPopular = Boolean(item.boosted) || Boolean(item.verified) || POPULAR_SLUGS.has(slug) || (!isDrop && idx < 12);

  // 0 to 19 for regular tools (including natural 0s, 1s, 2s...), up to 25 for popular tools
  let votes = h % 20; // 0..19
  if (item.boosted) {
    votes = 14 + (h % 12); // 14..25
  } else if (isPopular) {
    votes = h % 26; // 0..25
  }

  // Keep total outbound visits <= 2,000 across live tools (~1,400-1,600)
  const h2 = fnv1a(`visits:${id}`);
  const visits = item.boosted
    ? 6 + (h2 % 5) // 6..10
    : votes === 0
      ? h2 % 3 // 0..2
      : 2 + (h2 % 6); // 2..7

  return { votes, visits };
}

const alternPath = path.join(rootDir, 'public', 'data', 'altern_tools.json');
const altern = JSON.parse(fs.readFileSync(alternPath, 'utf8'));
const seededMap = new Map();
const updatedAltern = altern.map((item, idx) => {
  const stats = computeStats(item, idx, false);
  seededMap.set(item.id, stats);
  return { ...item, ...stats };
});
fs.writeFileSync(alternPath, JSON.stringify(updatedAltern, null, 2));

const dropsPath = path.join(rootDir, 'public', 'data', 'daily_drops.json');
const drops = JSON.parse(fs.readFileSync(dropsPath, 'utf8'));
const updatedDrops = drops.map((item, idx) => {
  const stats = computeStats(item, idx, true);
  return { ...item, ...stats };
});
fs.writeFileSync(dropsPath, JSON.stringify(updatedDrops));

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
const minV = Math.min(...allLive.map((x) => x.votes));
const maxV = Math.max(...allLive.map((x) => x.votes));
const zeroCount = allLive.filter((x) => x.votes === 0).length;
console.log(`Live tools (${allLive.length}): minVote=${minV}, maxVote=${maxV}, zeroVotes=${zeroCount}, totalVotes=${sumVotes}, totalVisits=${sumVisits}`);
console.log('Sample top 10:', updatedAltern.slice(0, 10).map((x) => `${x.name}:${x.votes}(v:${x.visits})`).join(', '));
