/**
 * Vercel Serverless Function: /api/claude-skills
 * Proxies verbatim skill listings, categories, and live search from https://claudeskills.info
 * so all 42,828 skills (857 pages, 61 categories) can be browsed with zero extra/fake text.
 */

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

function parseSkillsFromHtml(html, fallbackCat = '') {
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
      category: stripTags(catMatch?.[1] || '') || fallbackCat,
      installs: installsVal ? `${installsVal} installs` : '',
      stars: starsVal ? `${starsVal} stars` : '',
      skillUrl: skillHref.startsWith('http') ? skillHref : `https://claudeskills.info${skillHref}`,
      repoUrl: repoHref.startsWith('http') ? repoHref : `https://claudeskills.info${repoHref}`,
      installCommand: `npx skills add ${repo} --skill ${name} --agent claude-code`,
    });
  }
  return items;
}

function formatCompact(num) {
  const n = Number(num || 0);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(n);
}

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=1800, stale-while-revalidate=3600');

  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    const q = String(req.query?.q || '').trim();
    const category = String(req.query?.category || '').trim();
    const catName = String(req.query?.categoryName || '').trim();
    const sort = String(req.query?.sort || 'installs') === 'stars' ? 'stars' : 'installs';
    const page = Math.max(1, Math.min(857, parseInt(String(req.query?.page || '1'), 10) || 1));

    if (q) {
      const apiUrl = `https://claudeskills.info/api/skills-search?q=${encodeURIComponent(q)}`;
      const upstream = await fetch(apiUrl);
      if (!upstream.ok) return res.status(upstream.status).json({ error: 'Upstream search failed' });
      const data = await upstream.json();
      const results = (data.results || []).map((r, idx) => {
        const repo = String(r.r || '');
        const owner = repo.split('/')[0] || '';
        const name = String(r.n || '');
        const slugPath = `${repo}/${name}`;
        return {
          rank: idx + 1,
          name,
          repo,
          owner,
          description: String(r.d || ''),
          category: String(r.c || ''),
          installs: r.i !== undefined ? `${formatCompact(r.i)} installs` : '',
          stars: r.st !== undefined ? `${formatCompact(r.st)} stars` : '',
          skillUrl: `https://claudeskills.info/skills/${slugPath}/`,
          repoUrl: `https://claudeskills.info/skills/${repo}/`,
          installCommand: `npx skills add ${repo} --skill ${name} --agent claude-code`,
        };
      });
      return res.status(200).json({ source: 'live-search', total: results.length, skills: results });
    }

    let targetUrl;
    if (category && category !== 'all') {
      const cleanCat = category.replace(/[^a-zA-Z0-9.-]/g, '');
      targetUrl = page > 1
        ? `https://claudeskills.info/skills/category/${cleanCat}/page/${page}/`
        : `https://claudeskills.info/skills/category/${cleanCat}/`;
    } else {
      targetUrl = page > 1
        ? `https://claudeskills.info/skills/page/${page}/${sort === 'stars' ? '?sort=stars' : ''}`
        : `https://claudeskills.info/skills/${sort === 'stars' ? '?sort=stars' : ''}`;
    }

    const upstream = await fetch(targetUrl);
    if (!upstream.ok) return res.status(upstream.status).json({ error: 'Upstream page fetch failed' });
    const html = await upstream.text();
    const skills = parseSkillsFromHtml(html, catName);
    return res.status(200).json({ source: 'live-page', page, skills });
  } catch (err) {
    return res.status(500).json({ error: err instanceof Error ? err.message : 'Proxy error' });
  }
};
