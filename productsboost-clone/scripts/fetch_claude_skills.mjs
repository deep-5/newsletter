import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, '..', 'public', 'data', 'claude_skills.json');
const skillsDataTsPath = path.resolve(__dirname, '..', 'src', 'data', 'claudeSkillsData.ts');

function decodeEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&nbsp;/g, ' ')
    .trim();
}

function stripTags(html) {
  return decodeEntities(String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
}

export function parseSkillsFromHtml(html) {
  const olMatch = html.match(/<(?:ol|ul)[^>]*aria-label="Claude Skills"[^>]*>([\s\S]*?)<\/(?:ol|ul)>/);
  if (!olMatch) return [];
  const listHtml = olMatch[1];
  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/g;
  const items = [];
  let m;
  while ((m = liRegex.exec(listHtml)) !== null) {
    const li = m[1];
    const rankMatch = li.match(/<span[^>]*>\s*(\d+)\s*<\/span>/);
    const links = [...li.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    const skillHref = links[0]?.[1] || '';
    const name = stripTags(links[0]?.[2] || '');
    const repoHref = links[1]?.[1] || '';
    const repo = stripTags(links[1]?.[2] || '');
    const descMatch = li.match(/<span[^>]*mt-0\.5[^>]*>([\s\S]*?)<\/span>/);
    const catMatch = li.match(/<span[^>]*lg:block[^>]*>([\s\S]*?)<\/span>/);
    const installsMatch = li.match(/<span[^>]*tabular-nums[^>]*>([^<]+)<\/span>\s*<span[^>]*>installs<\/span>/);
    const starsMatch = li.match(/★<\/span>\s*(?:<!--\s*-->\s*)?([^<]+)<\/span>\s*<span[^>]*>stars<\/span>/);

    if (!name || !repo) continue;
    const owner = repo.split('/')[0] || '';
    const installsVal = stripTags(installsMatch?.[1] || '');
    const starsVal = stripTags(starsMatch?.[1] || '');
    items.push({
      rank: Number(rankMatch?.[1] || items.length + 1),
      name,
      repo,
      owner,
      description: stripTags(descMatch?.[1] || ''),
      category: stripTags(catMatch?.[1] || ''),
      installs: installsVal ? `${installsVal} installs` : '',
      stars: starsVal ? `${starsVal} stars` : '',
      skillUrl: skillHref.startsWith('http') ? skillHref : `https://claudeskills.info${skillHref}`,
      repoUrl: repoHref.startsWith('http') ? repoHref : `https://claudeskills.info${repoHref}`,
      installCommand: `npx skills add ${repo} --skill ${name} --agent claude-code`,
    });
  }
  return items;
}

async function fetchUrlSkills(url, fallbackCat = '') {
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const html = await res.text();
    const list = parseSkillsFromHtml(html);
    if (fallbackCat) {
      return list.map((it) => ({ ...it, category: it.category || fallbackCat }));
    }
    return list;
  } catch {
    return [];
  }
}

async function main() {
  const byUrl = new Map();
  const TOTAL_PAGES = 40; // Top 2,000 ranked skills verbatim
  const concurrency = 10;

  for (let start = 1; start <= TOTAL_PAGES; start += concurrency) {
    const batch = [];
    for (let p = start; p < start + concurrency && p <= TOTAL_PAGES; p++) {
      const url = p === 1
        ? 'https://claudeskills.info/skills/'
        : `https://claudeskills.info/skills/page/${p}/`;
      batch.push(fetchUrlSkills(url));
    }
    const results = await Promise.all(batch);
    for (const arr of results) {
      for (const item of arr) {
        if (!byUrl.has(item.skillUrl)) byUrl.set(item.skillUrl, item);
      }
    }
    console.log(`Ranked pages ${start}-${Math.min(start + concurrency - 1, TOTAL_PAGES)} -> ${byUrl.size} unique skills`);
  }

  // Also ensure every one of the 61 categories has verbatim skills included
  const tsContent = fs.readFileSync(skillsDataTsPath, 'utf8');
  const catMatches = [...tsContent.matchAll(/name:\s*'([^']+)',\s*count:\s*\d+,\s*url:\s*'([^']+)'/g)];
  const catEntries = catMatches
    .map((m) => ({ name: m[1], url: m[2] }))
    .filter((c) => c.name !== 'All skills');

  for (let start = 0; start < catEntries.length; start += concurrency) {
    const slice = catEntries.slice(start, start + concurrency);
    const results = await Promise.all(slice.map((c) => fetchUrlSkills(c.url, c.name)));
    results.forEach((arr, idx) => {
      const catName = slice[idx].name;
      for (const item of arr) {
        if (!byUrl.has(item.skillUrl)) {
          byUrl.set(item.skillUrl, { ...item, rank: byUrl.size + 1, category: item.category || catName });
        }
      }
    });
  }

  const all = Array.from(byUrl.values()).sort((a, b) => a.rank - b.rank);
  fs.writeFileSync(outPath, JSON.stringify(all));
  console.log(`Saved ${all.length} verbatim skills across all 61 categories to ${outPath} (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
