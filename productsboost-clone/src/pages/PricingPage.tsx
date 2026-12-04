import React, { useState } from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  Rocket,
  Crown,
  Megaphone,
  LayoutGrid,
  ChevronDown,
  ShieldCheck,
  RefreshCw,
  Zap,
  Sparkles,
} from 'lucide-react';
import { RoutePath } from '../types';

interface PricingPageProps {
  onNavigate: (route: RoutePath) => void;
}

const COMPARISON_ROWS = [
  { feature: 'Listed on weekly launch board', free: 'Yes', boost: 'Yes (Top priority)' },
  { feature: 'Dedicated public product page', free: 'Yes', boost: 'Yes' },
  { feature: 'Top 3 Winner badge', free: 'If ranked #1–#3', boost: 'If ranked #1–#3' },
  { feature: 'Gold verified badge', free: '—', boost: 'Included' },
  { feature: 'Highlighted gold row card', free: '—', boost: 'Included' },
  { feature: 'Placed above standard launches', free: '—', boost: 'Included' },
  { feature: 'Dofollow backlink', free: 'While badge is on site', boost: 'Always permanent' },
  { feature: 'Upvotes or badge requirement', free: '3 upvotes or badge', boost: 'No extra steps' },
  { feature: 'Launch week choice', free: 'Next open slot', boost: 'Any launch week' },
];

const PRICING_FAQS = [
  {
    q: 'Does Boost buy votes?',
    a: 'No. Boost never buys or inflates upvotes. Every product is still ranked purely by real community votes within its tier, while Boost highlights your launch card and places it above standard free entries.',
  },
  {
    q: 'When does my launch go live?',
    a: 'Launch weeks run Monday 00:00 UTC to Sunday 23:59 UTC. Free launches enter the next available weekly queue; Boosted launches let you pick any upcoming week immediately.',
  },
  {
    q: 'How do I unlock a free launch?',
    a: 'To keep spam out, free submissions unlock as soon as you upvote 3 fellow launches this week or add the small AIRABoost badge to your site footer.',
  },
  {
    q: 'Can I boost a launch I already submitted?',
    a: 'Yes! Open My launches in your workspace and upgrade any scheduled or live launch in one click — the gold badge and row highlight apply within seconds.',
  },
  {
    q: 'How do ad spots work?',
    a: 'Ad spots are booked per week (Monday to Sunday). You pick either the single Featured Spot directly below the Top 3 or one of 4 Right Sidebar ad cards visible across every page.',
  },
  {
    q: 'Is anything a subscription?',
    a: 'Never. Every Boost and weekly ad spot is a one-time payment processed securely via Stripe with zero recurring renewals.',
  },
];

export const PricingPage: React.FC<PricingPageProps> = ({ onNavigate }) => {
  const [hoveredOption, setHoveredOption] = useState<1 | 2 | 3 | 4>(2);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="px-4 sm:px-6 py-7 space-y-10 max-w-3xl mx-auto">
      {/* Hero */}
      <div className="text-center space-y-2.5">
        <div className="text-[11.5px] font-medium text-muted">Pricing</div>
        <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight text-ink leading-tight">
          Launch free. Boost for $4.99.
        </h1>
        <p className="text-[13.5px] text-muted">
          One-time payments. Ads are booked per week. Nothing renews.
        </p>

        <div className="flex items-center justify-center flex-wrap gap-x-5 gap-y-2 pt-2 text-[12px] text-ink-soft">
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="w-3.5 h-3.5 text-muted" />
            No subscription
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-muted" />
            Secure one-time checkout
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-muted" />
            Applied in seconds
          </span>
        </div>
      </div>

      {/* 2 Launch Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* 1. Free Launch */}
        <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                    1
                  </span>
                  <span className="text-[16px] font-bold text-ink">Free launch</span>
                </div>
                <p className="text-[12px] text-muted mt-1">
                  Everything to go live, no card required.
                </p>
              </div>
              <div className="w-9 h-9 rounded-xl border border-line bg-sunk flex items-center justify-center shrink-0">
                <Rocket className="w-4 h-4 text-ink-soft" />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-[34px] font-bold tracking-tight text-ink leading-none">$0</span>
              <span className="text-[12.5px] text-muted">forever</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
              {[
                'Listed on the weekly launch board, ranked by upvotes',
                'Your own public product page',
                'Winner badge if you finish in the top 3',
                'Track your launches in My launches',
                'Unlock it: upvote 3 launches or add our badge',
                'This week only · 100 free spots per week',
                'Dofollow backlink while our badge is on your site',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-muted shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/submit')}
            className="w-full h-10 rounded-full border border-line bg-surface hover:bg-sunk text-[13px] font-semibold text-ink flex items-center justify-center gap-1.5 transition-colors"
          >
            <span>Launch for free</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* 2. Boost Launch */}
        <div className="rounded-2xl border border-gold/60 bg-gold-wash/45 dark:bg-gold-wash/80 p-5 flex flex-col justify-between space-y-5 relative">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-[16px] font-bold text-ink">Boost launch</span>
                  <span className="rounded-full bg-gold/25 border border-gold/40 px-2 py-0.5 text-[10.5px] font-semibold text-[#7d5400] dark:text-[#fde68a]">
                    Most popular
                  </span>
                </div>
                <p className="text-[12px] text-muted mt-1">
                  No extra steps, and you stand out all week.
                </p>
              </div>
              <div className="w-9 h-9 rounded-xl border border-gold/40 bg-surface flex items-center justify-center shrink-0">
                <Crown className="w-4 h-4 text-gold" />
              </div>
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="text-[34px] font-bold tracking-tight text-ink leading-none">
                $4.99
              </span>
              <span className="text-[12.5px] text-muted">one-time</span>
            </div>

            <ul className="mt-5 space-y-2.5 text-[12.5px] text-ink-soft">
              {[
                'Everything in Free launch',
                'No upvotes or badge needed, any week',
                'Gold verified badge on the board and product page',
                'Highlighted gold row on the launch board',
                'Placed above standard launches',
                'Always dofollow backlink to your website',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/submit')}
            className="w-full h-10 rounded-full bg-ink text-paper text-[13px] font-semibold hover:opacity-90 flex items-center justify-center gap-1.5 transition-opacity shadow-sm"
          >
            <span>Boost for $4.99</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Advertise Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 text-[16px] font-bold text-ink">
              <Megaphone className="w-4 h-4 text-muted" />
              <span>Advertise</span>
            </div>
            <p className="text-[12.5px] text-muted mt-0.5">
              Booked per week, Monday to Sunday. Put your brand in front of makers and early adopters.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/sponsor')}
            className="text-[12.5px] font-semibold text-ink hover:underline shrink-0"
          >
            See availability →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* 3. Featured spot */}
          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                    3
                  </span>
                  <span className="text-[15px] font-bold text-ink">Featured spot</span>
                  <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-medium text-muted">
                    1 slot
                  </span>
                </div>
                <Megaphone className="w-4 h-4 text-muted" />
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-bold text-ink leading-none">$29</span>
                <span className="text-[12px] text-muted">per week</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Full-width banner directly under the Top 3 launches on desktop and mobile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-full bg-ink text-paper text-[12.5px] font-semibold hover:opacity-90 flex items-center justify-center gap-1"
            >
              <span>Book Featured · $29</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* 4. Right sidebar ad */}
          <div className="rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center">
                    4
                  </span>
                  <span className="text-[15px] font-bold text-ink">Right sidebar ad</span>
                  <span className="rounded-full bg-sunk border border-line px-2 py-0.5 text-[10px] font-medium text-muted">
                    4 slots
                  </span>
                </div>
                <LayoutGrid className="w-4 h-4 text-muted" />
              </div>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-[28px] font-bold text-ink leading-none">$9</span>
                <span className="text-[12px] text-muted">per week</span>
              </div>
              <p className="text-[12px] text-muted mt-2">
                Dedicated card beside every launch page on desktop, and under the board on mobile.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/sponsor')}
              className="w-full h-9 rounded-full border border-line bg-surface hover:bg-sunk text-[12.5px] font-semibold text-ink flex items-center justify-center gap-1"
            >
              <span>Book Sidebar · $9</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Where each option shows (Interactive Hover Mockup) */}
      <div className="space-y-4">
        <div>
          <h2 className="text-[16px] font-bold text-ink">Where each option shows</h2>
          <p className="text-[12.5px] text-muted mt-0.5">
            The numbers match the cards above. Hover one to see it in the picture.
          </p>
        </div>

        <div className="space-y-1.5">
          {[
            {
              id: 1 as const,
              title: 'Free launch',
              desc: "A regular row in your launch week's board, ranked by upvotes.",
            },
            {
              id: 2 as const,
              title: 'Boost launch',
              desc: 'A highlighted gold row with a verified badge, above standard launches.',
            },
            {
              id: 3 as const,
              title: 'Featured spot',
              desc: 'On the launch board, right under the top 3.',
            },
            {
              id: 4 as const,
              title: 'Right sidebar ad',
              desc: 'Right sidebar on every page, and under the board on smaller screens.',
            },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onMouseEnter={() => setHoveredOption(opt.id)}
              onClick={() => setHoveredOption(opt.id)}
              className={`w-full flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                hoveredOption === opt.id ? 'bg-sunk' : 'hover:bg-sunk/50'
              }`}
            >
              <span className="w-5 h-5 rounded-full bg-ink text-paper text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                {opt.id}
              </span>
              <div>
                <div className="text-[13px] font-semibold text-ink">{opt.title}</div>
                <div className="text-[12px] text-muted">{opt.desc}</div>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive Browser Mockup */}
        <div className="rounded-2xl border border-line bg-surface overflow-hidden shadow-sm">
          {/* Mockup Browser Topbar */}
          <div className="h-9 px-3 border-b border-line bg-sunk/60 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
            <div className="rounded-md border border-line bg-surface px-4 py-0.5 text-[10.5px] text-muted">
              🔒 airaboost.vercel.app
            </div>
            <div className="w-10" />
          </div>

          <div className="p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px]">
            {/* Mockup Feed */}
            <div className="sm:col-span-2 space-y-2">
              <div className="text-[9.5px] font-mono uppercase tracking-wider text-faint">
                LAUNCHING THIS WEEK
              </div>
              {[
                { rank: 1, name: 'Google Gemini', desc: "Google's AI assistant for writing and research", votes: 184 },
                { rank: 2, name: 'Notion', desc: 'One workspace for notes, docs and projects', votes: 152 },
                { rank: 3, name: 'Figma', desc: 'Design, prototype and hand off together', votes: 139 },
              ].map((m) => (
                <div
                  key={m.rank}
                  className="rounded-xl border border-line p-2.5 flex items-center justify-between"
                >
                  <div>
                    <div className="font-semibold text-ink">{m.name}</div>
                    <div className="text-[10px] text-muted">{m.desc}</div>
                  </div>
                  <span className="rounded-lg border border-line px-2 py-1 text-[10px] font-semibold">
                    ^ {m.votes}
                  </span>
                </div>
              ))}

              {/* Placement 3: Featured Spot */}
              <div
                className={`rounded-xl border p-2.5 flex items-center justify-between transition-all ${
                  hoveredOption === 3
                    ? 'border-ink ring-2 ring-ink/15 bg-sunk'
                    : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-ink text-paper text-[9px] font-bold flex items-center justify-center">
                    3
                  </span>
                  <div>
                    <div className="font-semibold text-ink">
                      Google Cloud <span className="text-[9px] font-mono bg-sunk px-1 rounded">SPONSORED</span>
                    </div>
                    <div className="text-[10px] text-muted">$300 in free credits for startups</div>
                  </div>
                </div>
                <span className="rounded-md bg-ink text-paper px-2 py-1 text-[9.5px] font-semibold">
                  Get credits ↗
                </span>
              </div>

              {/* Placement 2: Boost launch */}
              <div
                className={`rounded-xl border p-2.5 flex items-center justify-between transition-all ${
                  hoveredOption === 2
                    ? 'border-gold ring-2 ring-gold/25 bg-gold-wash'
                    : 'border-gold/40 bg-gold-wash/40'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-ink text-paper text-[9px] font-bold flex items-center justify-center">
                    2
                  </span>
                  <div>
                    <div className="font-semibold text-ink flex items-center gap-1">
                      Linear <Sparkles className="w-3 h-3 text-gold" />
                    </div>
                    <div className="text-[10px] text-muted">The issue tracker built for speed</div>
                  </div>
                </div>
                <span className="rounded-lg border border-gold/40 px-2 py-1 text-[10px] font-semibold">
                  ^ 97
                </span>
              </div>

              {/* Placement 1: Free launch */}
              <div
                className={`rounded-xl border p-2.5 flex items-center justify-between transition-all ${
                  hoveredOption === 1
                    ? 'border-ink ring-2 ring-ink/15 bg-sunk'
                    : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-ink text-paper text-[9px] font-bold flex items-center justify-center">
                    1
                  </span>
                  <div>
                    <div className="font-semibold text-ink">Lumen Notes</div>
                    <div className="text-[10px] text-muted">Turn messy meeting notes into action lists</div>
                  </div>
                </div>
                <span className="rounded-lg border border-line px-2 py-1 text-[10px] font-semibold">
                  ^ 42
                </span>
              </div>
            </div>

            {/* Mockup Sidebar: Placement 4 */}
            <div
              className={`space-y-2 rounded-xl p-2 transition-all ${
                hoveredOption === 4 ? 'ring-2 ring-ink/20 bg-sunk/60' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[9.5px] font-mono text-faint">SIDEBAR</span>
                <span className="w-4 h-4 rounded-full bg-ink text-paper text-[9px] font-bold flex items-center justify-center">
                  4
                </span>
              </div>
              {['Shopify', 'Loom', 'Notion'].map((b) => (
                <div key={b} className="rounded-xl border border-line bg-surface p-2.5 space-y-1">
                  <div className="font-semibold text-ink">{b}</div>
                  <div className="text-[9.5px] text-muted">Sponsored card beside every launch</div>
                  <div className="inline-block rounded border border-line px-1.5 py-0.5 text-[9px] font-medium">
                    Try {b} ↗
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Free vs Boost Table */}
      <div className="space-y-3">
        <h2 className="text-[16px] font-bold text-ink">Free vs Boost</h2>
        <div className="rounded-2xl border border-line bg-surface overflow-hidden">
          <table className="w-full text-left text-[12.5px]">
            <thead className="bg-sunk border-b border-line text-[11px] uppercase tracking-wider text-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">What you get</th>
                <th className="px-4 py-3 font-semibold">Free ($0)</th>
                <th className="px-4 py-3 font-semibold">Boost ($4.99)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-sunk/40">
                  <td className="px-4 py-2.5 font-medium text-ink">{row.feature}</td>
                  <td className="px-4 py-2.5 text-muted">{row.free}</td>
                  <td className="px-4 py-2.5 font-semibold text-ink">{row.boost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-3">
        <h2 className="text-[16px] font-bold text-ink">Questions</h2>
        <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
          {PRICING_FAQS.map((faq, idx) => {
            const open = openFaq === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(open ? null : idx)}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left text-[13px] font-semibold text-ink hover:bg-sunk/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted transition-transform ${
                      open ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {open && (
                  <div className="px-4 pb-3.5 text-[12.5px] text-muted leading-relaxed">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
