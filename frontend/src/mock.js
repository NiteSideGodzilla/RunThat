// Mock data for RunThat — a friendlier RevenueCat clone
// All content is mocked here for the frontend-only build

export const brand = {
  name: 'RunThat',
  tagline: 'Money stuff for your app. Made stupid simple.',
  subtag: "We handle the boring parts so you can build the fun parts. Sell things inside your app on iPhone, Android, and the web — without pulling your hair out.",
};

export const stats = [
  { value: '140K+', label: 'Apps we power' },
  { value: '4B+', label: 'API zaps per day' },
  { value: '$18B+', label: 'Money moved' },
  { value: '99.99%', label: 'Uptime, no drama' },
];

export const logos = [
  'Notion', 'Duolingo', 'Superhuman', 'Calm', 'Headspace',
  'Strava', 'Runna', 'Dipsea', 'VSCO', 'Pixelcut', 'Ladder', 'CardPointers',
];

export const forWho = [
  {
    who: 'Engineers',
    what: 'Stop babysitting Apple + Google receipts.',
    plain: 'We deal with the weird bugs. You ship features.',
    href: '/product',
  },
  {
    who: 'Marketers',
    what: 'One source of truth for every subscriber.',
    plain: 'Know who bought what, everywhere. No spreadsheets.',
    href: '/product',
  },
  {
    who: 'Product',
    what: 'Test paywalls without shipping an update.',
    plain: 'Change prices in 3 clicks. Find what makes people pay.',
    href: '/product',
  },
  {
    who: 'Support',
    what: 'See the whole customer in one screen.',
    plain: 'Refunds, receipts, plans — all in one place.',
    href: '/product',
  },
  {
    who: 'Data',
    what: 'Clean numbers, piped where you already work.',
    plain: 'BigQuery, Snowflake, Amplitude — plug and play.',
    href: '/product',
  },
  {
    who: 'Leadership',
    what: 'Real MRR, not vibes.',
    plain: 'A dashboard your CFO will actually trust.',
    href: '/product',
  },
];

export const bigFeatures = [
  {
    kicker: 'Backend-in-a-box',
    title: 'Your subscription backend, already built.',
    body: 'Purchases, receipts, refunds, renewals — RunThat handles all of it across App Store, Play Store, Roku, Web. You call one SDK. That is it.',
    bullets: ['Drop-in SDK for iOS, Android, RN, Flutter, Web', 'Server-side receipt validation', 'Webhooks for every event'],
  },
  {
    kicker: 'Paywalls',
    title: 'Ship paywalls without shipping the app.',
    body: 'Pre-made templates you can tweak in a visual editor. Push changes live in seconds. No App Store review roulette.',
    bullets: ['15+ battle-tested templates', 'Segment by country, plan, cohort', 'Remote config, zero downtime'],
  },
  {
    kicker: 'Experiments',
    title: 'A/B test prices like a grown-up.',
    body: 'Try 3 prices at once. RunThat splits traffic, measures true LTV, and tells you the winner. In plain English.',
    bullets: ['Auto significance detection', 'Full-funnel analytics', 'Rollback in one click'],
  },
  {
    kicker: 'Retention',
    title: 'Save customers before they leave.',
    body: 'Auto win-back offers, refund handling, cross-grade prompts. Every dollar you keep is a dollar you did not have to re-earn.',
    bullets: ['Automated Apple refund handling', 'Win-back campaigns', 'Self-serve customer portal'],
  },
];

export const featureGrid = [
  { icon: 'Zap', title: 'Instant setup', body: 'Copy the SDK, paste the key, done. 10 minutes tops.' },
  { icon: 'Globe2', title: 'Everywhere', body: 'iOS, Android, Web, Smart TVs. One dashboard for all.' },
  { icon: 'ShieldCheck', title: 'SOC2 + GDPR', body: 'Boring compliance stuff already handled. You are welcome.' },
  { icon: 'LineChart', title: 'Real numbers', body: 'MRR, churn, LTV, cohorts. Live. No SQL required.' },
  { icon: 'Wand2', title: 'No-code paywalls', body: 'Drag, drop, publish. Your designer will love you.' },
  { icon: 'PlugZap', title: '80+ integrations', body: 'Braze, Amplitude, Segment, Slack. Plug them all in.' },
  { icon: 'RefreshCcw', title: 'Auto refunds', body: 'Handle Apple refund requests without lifting a finger.' },
  { icon: 'Users', title: 'Real humans', body: 'Slack support with actual engineers. Not a bot maze.' },
];

export const testimonials = [
  { quote: "We ripped out 8 months of custom code. Shipped RunThat in a weekend. Sleep restored.", name: 'Ada Chen', role: 'Staff Engineer, Notely', logo: 'Notely' },
  { quote: "Our marketing team stopped asking me for CSVs at 11pm. That alone is worth it.", name: 'Marcus Reed', role: 'CTO, Runna clone', logo: 'Trailmix' },
  { quote: "A/B tested 4 paywalls in a week. Found one that pumped conversion 22%. Wild.", name: 'Priya Shah', role: 'Head of Growth, Pixelate', logo: 'Pixelate' },
  { quote: "I quit my day job 11 months after switching. Not a coincidence.", name: 'Sam Ortiz', role: 'Founder, CardStack', logo: 'CardStack' },
  { quote: "The refund automation alone paid for the whole product. Twice.", name: 'Jess Kim', role: 'Ops Lead, Dipseay', logo: 'Dipseay' },
  { quote: "Their docs are shorter than most tweets. Which is a compliment.", name: 'Leo Park', role: 'iOS Dev, VSCOpy', logo: 'VSCOpy' },
];

export const caseStudies = [
  { company: 'Runna clone', metric: '30x', label: 'year-over-year growth', color: 'lime', blurb: 'How a running app grew from 4K to 120K subs in 12 months.' },
  { company: 'Pixelate', metric: '+22%', label: 'paywall conversion', color: 'coral', blurb: 'Two experiments. One winner. A big fat bump.' },
  { company: 'Dipseay', metric: '-36%', label: 'refund rate', color: 'sky', blurb: 'Automated refunds saved the whole finance team.' },
  { company: 'HolyStream', metric: '80%', label: 'revenue from marketing', color: 'lime', blurb: 'The single dashboard that runs their whole business.' },
  { company: 'Notely', metric: '6000hrs', label: 'engineer time saved', color: 'coral', blurb: 'What a small team does with all that reclaimed time.' },
  { company: 'CardStack', metric: '1 year', label: 'to quit the day job', color: 'sky', blurb: 'From weekend side project to full-time income.' },
];

export const pricingTiers = [
  {
    name: 'Starter',
    price: '$0',
    tag: 'Free + 3% of revenue',
    plain: 'Free forever. We take 3% of what you make so we can keep the lights on.',
    features: ['Unlimited MTR', 'All core features', 'Community support', 'Unlimited apps', '3% fee on tracked revenue'],
    cta: 'Start free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$4.99',
    tag: 'per month + 1% of revenue',
    plain: 'Pay a tiny monthly fee, we drop our cut to 1%. Pays for itself once you cross ~$250/mo.',
    features: ['Everything in Starter', 'Only 1% fee (save 2%)', 'Paywalls + Experiments', 'All 80+ integrations', 'Priority email support', 'Advanced analytics'],
    cta: 'Subscribe $4.99/mo',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: "Let's chat",
    tag: 'Custom',
    plain: 'For companies that need SLAs, SSO, and a phone number that works.',
    features: ['Custom volume pricing', 'Dedicated Slack channel', 'SSO + SAML', '99.99% uptime SLA', 'Solutions engineer'],
    cta: 'Talk to us',
    highlight: false,
  },
];

export const faqs = [
  { q: 'Wait, why is this better than RevenueCat?', a: 'Same superpowers, friendlier docs, cheaper on volume, and a support team that actually replies. Also, way less jargon.' },
  { q: 'How long does setup take?', a: 'About one coffee. The SDK is 4 lines. Seriously.' },
  { q: 'What platforms are supported?', a: 'iOS, Android, React Native, Flutter, Web (Stripe + Paddle), Roku, Amazon. If it plays a paywall, we support it.' },
  { q: 'Do I have to move all my data?', a: 'Nope. We have a zero-downtime migration tool. Keep your subscribers, keep your history, no drama.' },
  { q: 'Is my customer data safe?', a: 'SOC 2 Type II, GDPR, CCPA. We take security seriously so you do not have to think about it.' },
  { q: 'What if I need help?', a: 'Free plan gets community + docs. Pro gets email in 12h. Enterprise gets a shared Slack channel with real engineers.' },
];

export const blogPosts = [
  { tag: 'Growth', title: 'The 5-second rule for paywalls that convert', mins: 6, date: 'Jul 12, 2025' },
  { tag: 'Engineering', title: 'Why we ditched server-driven UI (and came back)', mins: 9, date: 'Jul 8, 2025' },
  { tag: 'Marketing', title: 'Cohort payback: the only KPI that matters', mins: 4, date: 'Jul 3, 2025' },
  { tag: 'Product', title: 'A visual guide to subscription lifecycles', mins: 12, date: 'Jun 27, 2025' },
  { tag: 'Growth', title: 'How Runna clone hit 30x growth in a year', mins: 7, date: 'Jun 20, 2025' },
  { tag: 'Engineering', title: 'Building a refund automation that pays for itself', mins: 5, date: 'Jun 14, 2025' },
];

export const navLinks = [
  { label: 'Product', href: '/product' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Customers', href: '/customers' },
  { label: 'Blog', href: '/blog' },
  { label: 'Docs', href: '#', external: true },
];
