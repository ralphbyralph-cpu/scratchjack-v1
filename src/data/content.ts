/**
 * Sample content — exact values from the prototype (README "Sample Data").
 * In production these come from the rankings feed / YouTube proxy / CMS.
 */

export const STATES = [
  'Texas',
  'Florida',
  'New York',
  'California',
  'Ohio',
  'Georgia',
  'Pennsylvania',
  'New Jersey',
  'Illinois',
  'Arizona',
  'Michigan',
  'Virginia',
] as const;

export type Ticket = {
  rank: number;
  name: string;
  price: number;
  ev: number;
  odds: string;
  left: string;
};

export const TICKETS: Ticket[] = [
  { rank: 1, name: '500X Loteria', price: 30, ev: 8.2, odds: '1 in 3.21', left: '4 of 6' },
  { rank: 2, name: 'Ultimate Millions', price: 50, ev: 6.7, odds: '1 in 3.04', left: '2 of 4' },
  { rank: 3, name: 'Gold Rush Tripler', price: 25, ev: 5.1, odds: '1 in 3.55', left: '7 of 10' },
  { rank: 4, name: 'Lucky 7s Bonus', price: 20, ev: 2.9, odds: '1 in 3.78', left: '12 of 20' },
  { rank: 5, name: 'Neon Cash Blowout', price: 10, ev: 0.4, odds: '1 in 4.10', left: '30 of 50' },
  { rank: 6, name: 'Diamond Dazzler', price: 5, ev: -1.8, odds: '1 in 4.66', left: '88 of 120' },
  { rank: 7, name: 'Triple Cherry', price: 3, ev: -3.2, odds: '1 in 4.90', left: '210 of 300' },
  { rank: 8, name: 'Quick Spin', price: 2, ev: -5.6, odds: '1 in 5.20', left: '540 of 800' },
];

/** EV bar fill = clamp(5, (ev + 8) / 17 * 100, 100). */
export function evBarPct(ev: number): number {
  return Math.max(5, Math.min(100, Math.round(((ev + 8) / 17) * 100)));
}

export function evLabel(ev: number): string {
  return (ev > 0 ? '+' : '') + ev.toFixed(1) + '%';
}

export type Video = { title: string; dur: string; views: string };

export const FEATURED_VIDEO = {
  title: "I Bought $1,000 in Texas Scratch-Offs — Here’s What Happened",
  dur: '18:24',
  meta: '142K views · 2 days ago',
};

export const VIDEOS: Video[] = [
  { title: '$50 Tickets ONLY — Did We Actually Profit?', dur: '12:05', views: '88K' },
  { title: 'Top 5 Scratchers to AVOID Right Now', dur: '9:41', views: '210K' },
  { title: 'Claiming a $10,000 Winner LIVE', dur: '22:13', views: '305K' },
  { title: 'Florida vs Texas — Who Has Better Odds?', dur: '14:30', views: '67K' },
  { title: 'How I Read the Prizes-Remaining Data', dur: '7:58', views: '54K' },
  { title: '$5 Challenge: Turning $100 Into a Win', dur: '16:02', views: '120K' },
];

export type GuideStep = { n: number; title: string; text: string };

export const GUIDE_STEPS: GuideStep[] = [
  {
    n: 1,
    title: 'Pick your state',
    text: 'We pull live prize data straight from your state lottery the moment it updates.',
  },
  {
    n: 2,
    title: 'We crunch the odds',
    text: 'Remaining top prizes divided by tickets left tells us what each game is really worth today.',
  },
  {
    n: 3,
    title: 'Every ticket gets ranked',
    text: 'A single Net EV score scores each scratcher on its true expected payout — apples to apples.',
  },
  {
    n: 4,
    title: 'Play smarter',
    text: 'Chase the green, skip the red. Spend on the games that still have winners in them.',
  },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: 'What does "Net EV" mean?',
    a: 'Net EV is the expected return per dollar after accounting for the prizes still unclaimed. Positive means the game currently pays back more than average; negative means the best prizes are mostly gone.',
  },
  {
    q: 'How often is the data updated?',
    a: 'Prize-remaining counts refresh automatically every day, and rankings re-sort the moment a top prize is claimed.',
  },
  {
    q: 'Does ScratchJack sell tickets?',
    a: 'No. We are an informational odds tracker only. Buy tickets through your official state lottery retailers.',
  },
];

export type Post = { title: string; cat: string; date: string; read: string };

export const POSTS: Post[] = [
  { title: "The Real Math Behind 'Prizes Remaining'", cat: 'Strategy', date: 'Jun 12', read: '6 min read' },
  { title: 'Why $30 Tickets Usually Beat $5 Tickets', cat: 'Odds', date: 'Jun 5', read: '8 min read' },
  { title: 'State-by-State: Best Scratch-Off Odds 2026', cat: 'Rankings', date: 'May 28', read: '11 min read' },
  { title: 'Bankroll Management for Scratch Players', cat: 'Strategy', date: 'May 20', read: '5 min read' },
  { title: 'How We Calculate the ScratchJack EV Score', cat: 'Behind the Scenes', date: 'May 10', read: '9 min read' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  Strategy: '#34E4D6',
  Odds: '#FFC83D',
  Rankings: '#FF4D9D',
  'Behind the Scenes': '#9D7CFF',
};

export type Badge = { name: string; icon: string; earned: boolean };

export const BADGES: Badge[] = [
  { name: 'First Scratch', icon: '★', earned: true },
  { name: '7-Day Streak', icon: '7', earned: true },
  { name: 'High Roller', icon: '♦', earned: true },
  { name: 'Odds Master', icon: '%', earned: false },
];

export const REWARDS_COPY = {
  tagline: 'Play the odds, not the hype.',
  story:
    "ScratchJack tracks every state lottery's scratch-off prizes in real time, then ranks each ticket by its true expected value — so you always know which games still have the big winners waiting, and which are dead. No hype. Just the math.",
  stats: [
    { value: '12', label: 'STATES', color: '#FFC83D', border: 'rgba(255,200,61,0.22)' },
    { value: '480+', label: 'TICKETS', color: '#34E4D6', border: 'rgba(52,228,214,0.22)' },
    { value: '24/7', label: 'UPDATES', color: '#FF4D9D', border: 'rgba(255,77,157,0.22)' },
  ],
};

export const URLS = {
  youtube: 'https://www.youtube.com/@ScratchJackOfficial',
  website: 'https://www.scratchjack.com/',
};

export const XP = { pct: 62, label: '1,240 / 2,000 XP' };

export function levelTitle(level: number): string {
  if (level >= 10) return 'The Whale';
  if (level >= 7) return 'High Roller';
  if (level >= 4) return 'Card Shark';
  return 'Rookie';
}
