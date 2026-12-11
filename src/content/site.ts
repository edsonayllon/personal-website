// Single source of truth for identity, metrics, and structured content.
// Every figure here is stated exactly as it appears in the resume PDF, the
// product-fintech base in the resume repo (bases/product-fintech/resume.tex), with
// wording rules from its content/master.md. Keep them character-identical so
// recruiters cross-checking see no drift.

export const site = {
  name: 'Edson Ayllon',
  title: 'Edson Ayllon — Product Manager',
  description:
    'Product manager with 8 years delivering consumer software, growing AUM from a $9M bear-market low to $125M+. Founder of Ayllon Labs, where I have shipped ten apps on my own.',
  url: 'https://edsonayllon.com',
  email: 'eayllon1@gmail.com',
  twitterHandle: '@relativeread',
  ogImage: '/og/site.png',
} as const;

export const resumePath = '/resume/edson-ayllon-resume.pdf';

export const socials = [
  { label: 'GitHub', href: 'https://github.com/edsonayllon' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/edson-ayllon/' },
  { label: 'Medium', href: 'https://medium.com/@edsonayllon' },
  { label: 'X (Twitter)', href: 'https://twitter.com/relativeread' },
] as const;

export const metrics = [
  // $125M+ is the platform's peak; the $9M is a mid-tenure low, not where Edson started.
  {
    value: '$125M+',
    label: 'Assets under management',
    context: 'at Chamber, grown from a $9M bear-market low',
  },
  {
    value: '~7x',
    label: 'Monthly revenue growth',
    context: 'to $3.4M annualized, by closing a competitive fee gap',
  },
  // Toros' active users (not "returning"), grown by incentives (never "loss aversion").
  {
    value: '9.5x',
    label: 'Weekly active users',
    context: 'on Toros, from 600 to 5,700',
  },
  {
    value: '$3.5M',
    label: 'Day-one deposits',
    context: 'on the mStable relaunch, where I owned product and marketing',
  },
] as const;

export interface CaseStudy {
  slug: string;
  eyebrow: string;
  title: string;
  outcome: string;
  metric: string;
}

// Order here drives both the home-page grid and prev/next navigation.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'chamber',
    eyebrow: 'Chamber · Senior Product Manager',
    title: 'Repositioning a four-year-old investment platform for the AI era',
    outcome:
      'Owned the rebrand from dHEDGE to Chamber and the pivot to AI-managed vaults: naming, positioning, and launch, with 10 partner organizations co-promoting.',
    metric: '+73% monthly active users',
  },
  {
    slug: 'retention',
    eyebrow: 'Toros · Growth',
    title: 'From 600 to 5,700 weekly active users',
    outcome:
      'Built referral, leaderboard, and achievements systems around what Toros users wanted, shipped in staged rollouts.',
    metric: '9.5x weekly active users',
  },
  {
    slug: 'mstable',
    eyebrow: 'mStable · Relaunch',
    title: 'Relaunching a yield product to $3.5M in deposits on day one',
    outcome:
      'Owned product and marketing for the relaunch, securing co-promotion from Ethena, Aave, and the Ethereum Foundation.',
    metric: '$3.5M day-one deposits',
  },
  {
    slug: 'ai-apps',
    eyebrow: 'Ayllon Labs · 2026',
    title: 'Five consumer apps, each with its own bet on AI',
    outcome:
      'Shipped five complete consumer apps solo, on cloud AI, a cloud model with an on-device fallback, fully on-device AI, and no model at all. All five are live on the App Store.',
    metric: '5 apps · 5 App Store releases',
  },
];

export const professionalProducts = [
  {
    name: 'Chamber',
    href: 'https://chamberfi.com',
    domain: 'chamberfi.com',
    description:
      'Investment platform for tokenized vaults — live since 2020 with zero security incidents.',
  },
  {
    name: 'mStable',
    href: 'https://mstable.com',
    domain: 'mstable.com',
    description: 'Automated yield product that efficiently stacks yield across markets.',
  },
  {
    name: 'Toros',
    href: 'https://toros.finance',
    domain: 'toros.finance',
    description: 'Leveraged tokens with built-in downside protections.',
  },
] as const;

// Ayllon Labs apps. `headline` is each app's own pitch line, as on ayllonlabs.com.
// `note` always says how the app is built. Order: the featured app, then App Store
// apps, then Mac apps downloaded from their own sites, so the grid fills 3 × 3.
export interface PersonalProduct {
  name: string;
  href: string;
  domain: string;
  icon: string;
  headline: string;
  description: string;
  note: string;
  appStore?: string;
  // Mac apps get the "Mac App Store" badge, per Apple's badge guidelines.
  platform?: 'mac';
  // Meta Horizon Store listing.
  quest?: string;
  // Downloaded from its own site instead of a store.
  direct?: boolean;
  // The one app shown large, with its screenshot and results. The results are
  // character-identical to the resume.
  featured?: {
    shot: string;
    shotWidth: number;
    shotHeight: number;
    shotAlt: string;
    results: { value: string; label: string; context: string }[];
  };
}

export const personalProducts: PersonalProduct[] = [
  {
    name: 'Grava',
    href: 'https://gravacal.com',
    domain: 'gravacal.com',
    icon: '/projects/grava-icon.png',
    headline: 'Snap your meal. The counting is done.',
    description:
      'An AI calorie tracker for iPhone and iPad. Photograph a plate and it estimates calories and macros as honest ranges, not false precision.',
    note: 'Gemini · on-device Apple Intelligence fallback',
    appStore: 'https://apps.apple.com/us/app/grava/id6790959541',
    featured: {
      shot: '/projects/grava-today.jpg',
      shotWidth: 1280,
      shotHeight: 923,
      shotAlt:
        'The Grava Today screen on an iPad: a smiling cat above the day’s calories, protein, carbs and fat, beside the plan and the meals logged so far.',
      results: [
        {
          value: '21.13%',
          label: 'App Store conversion rate',
          context: 'top quartile among free Health & Fitness apps',
        },
        {
          value: 'under 25¢',
          label: 'AI cost per user per month',
          context: 'compressed photos; repeat meals skip the model',
        },
      ],
    },
  },
  {
    name: 'Cleared',
    href: 'https://clearedfirst.com',
    domain: 'clearedfirst.com',
    icon: '/projects/cleared-icon.png',
    headline: 'Say the goal. Get the shortest path to it.',
    description: 'An AI to-do app that drafts the steps and shows you three to do today.',
    note: 'Gemini · MCP for Claude',
    appStore: 'https://apps.apple.com/us/app/cleared-first/id6792591159',
  },
  {
    name: 'IronProof',
    href: 'https://ironproof.org',
    domain: 'ironproof.org',
    icon: '/projects/ironproof-icon.png',
    headline: 'The scale lies. Proof doesn’t.',
    description: 'Progress photos side by side, with the days and pounds between them, synced across devices.',
    note: 'Cross-platform · no model',
    appStore: 'https://apps.apple.com/us/app/ironproof-photos/id6790628450',
  },
  {
    name: 'Vesica',
    href: 'https://vesicabible.com',
    domain: 'vesicabible.com',
    icon: '/projects/vesica-icon.png',
    headline: 'Nothing between you and His Word.',
    description:
      'A quiet Bible for iPhone, iPad, Mac and the web: pages that turn like paper, a notebook beside them, answers that quote Scripture.',
    note: 'Claude · answers quoted from your Bible',
    appStore: 'https://apps.apple.com/us/app/vesica-bible-notes-ask-ai/id6825175034',
  },
  {
    name: 'Luvoz',
    href: 'https://luvoz.app',
    domain: 'luvoz.app',
    icon: '/projects/luvoz-icon.png',
    headline: 'Every word you learn lights up the next.',
    description:
      'Learn a language through phrases people actually say, each joined to words you already know.',
    note: 'Spaced repetition · iPhone, iPad and the web',
    appStore: 'https://apps.apple.com/us/app/luvoz-learn-languages/id6843190462',
  },
  {
    name: 'Sudoku Cubes',
    href: 'https://sudokucubes.com',
    domain: 'sudokucubes.com',
    icon: '/projects/sudoku-cubes-icon.png',
    headline: 'You’ve solved a thousand sudokus. Never one like this.',
    description: 'Six puzzles wrapped around one cube and linked at the edges. Hand-drawn and watercolor-soft.',
    note: 'Godot · iPhone, iPad, Mac, Vision Pro, Meta Quest',
    appStore: 'https://apps.apple.com/us/app/sudoku-cubes-spin-solve/id6823939949',
    quest: 'https://www.meta.com/experiences/sudoku-cubes/1399039599958309/',
  },
  {
    name: 'Delecto',
    href: 'https://delecto.app',
    domain: 'delecto.app',
    icon: '/projects/delecto-icon.png',
    headline: '600 frames. Four keepers. One bracket.',
    description: 'A Mac app that culls a photo shoot like a tournament, two photos at a time.',
    note: 'On-device AI · no cloud',
    appStore: 'https://apps.apple.com/us/app/delecto/id6819971928',
    platform: 'mac',
  },
  {
    name: 'Process Code',
    href: 'https://code.ayllonlabs.com',
    domain: 'code.ayllonlabs.com',
    icon: '/projects/process-code-icon.png',
    headline: 'Nothing between you and your coding agent.',
    description: 'A 4 MB Mac editor that opens every folder with Claude Code already running in it.',
    note: 'Claude Code · native Mac · open source',
    direct: true,
  },
  {
    name: 'Repo Select',
    href: 'https://repo.ayllonlabs.com',
    domain: 'repo.ayllonlabs.com',
    icon: '/projects/repo-select-icon.png',
    headline: 'Every repo on your Mac, one keystroke from open.',
    description: 'Every repository, with what’s changed and what’s waiting to push, in a 3.4 MB app.',
    note: 'Native Mac · open source',
    direct: true,
  },
  {
    name: 'Lean Sheets',
    href: 'https://sheets.ayllonlabs.com',
    domain: 'sheets.ayllonlabs.com',
    icon: '/projects/lean-sheets-icon.png',
    headline: 'Your AI can finally do your spreadsheets.',
    description: 'A Mac spreadsheet app under 3 MB that your AI can read, edit and sort, cell by cell.',
    note: 'MCP server for AI agents · open source',
    direct: true,
  },
];

// Edson's LLC. The work dates from May 2026; the LLC was incorporated in Nov 2026.
// Never write that the LLC existed in May. Gloss and title match the resume.
export const ayllonLabs = {
  name: 'Ayllon Labs',
  href: 'https://ayllonlabs.com',
  domain: 'ayllonlabs.com',
  gloss: 'Solo studio for consumer apps and games, incorporated 2026',
} as const;

export const experience = [
  {
    company: 'Ayllon Labs',
    role: 'Founder & Product Manager',
    period: 'May 2026 – Present',
    summary:
      'Solo studio for consumer apps and games, incorporated 2026. Built Grava, an AI calorie app, with a 21.13% conversion rate on the App Store, top quartile among free Health & Fitness apps, and held its AI costs under 25¢ per user per month.',
  },
  {
    company: 'Chamber (formerly dHEDGE)',
    role: 'Senior Product Manager',
    period: 'Jan 2024 – Apr 2026',
    summary:
      'Worked with a team of 10 engineers and designers. Attracted ~$110M of Chamber’s $125M+ assets under management by launching Toros as a brand on the platform; grew monthly revenue ~7x to $3.4M annualized by closing a competitive fee gap; grew Toros’ weekly active users 9.5x (600 to 5,700); grew monthly active users 73% by owning the Chamber rebrand; and attracted $3.5M in day-one deposits for the mStable relaunch.',
  },
  {
    company: 'dHEDGE',
    role: 'Technical Product Manager',
    period: 'May 2021 – Dec 2023',
    summary:
      'Attracted $1M in month one and $6.5M in deposits the next six months of the V2 platform launch, with a roadmap shaped by user interviews, and led the launch on a second network, which attracted over $300K in its first month.',
  },
  {
    company: 'dHEDGE',
    role: 'Senior Frontend Engineer',
    period: 'Jan 2021 – May 2021',
    summary:
      'Cut users’ network transaction fees up to 90% on managed portfolio products by integrating a lower-fee oracle-based swap route into the React TypeScript trading UI.',
  },
  {
    company: 'Infosys (contracted to Starbucks)',
    role: 'Associate, promoted to Senior Associate',
    period: 'Nov 2019 – Dec 2020',
    summary:
      'Fixed a logic-breaking edge case in Starbucks’ in-house food-thaw app for sessions crossing midnight by refactoring the screen-routing logic in React, tested with Jest unit tests and smoke tests.',
  },
  {
    company: 'Freelance',
    role: 'Frontend Engineer',
    period: 'Jun 2018 – Nov 2019',
    summary:
      'Shipped apps and smart contract integrations across five crypto startups, from a trading app built from scratch to new margin-trading liquidity routes and a cryptographically secured paywall.',
  },
  {
    company: 'The Pennsylvania State University',
    role: 'B.S. Energy Engineering',
    period: 'May 2019',
    summary: '',
  },
] as const;
