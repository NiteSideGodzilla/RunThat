# Seed data for RunThat content collections
# Mirrors the frontend mock.js content so the API returns real dynamic data.

TESTIMONIALS = [
    {"quote": "We ripped out 8 months of custom code. Shipped RunThat in a weekend. Sleep restored.", "name": "Ada Chen", "role": "Staff Engineer, Notely", "logo": "Notely", "order": 1},
    {"quote": "Our marketing team stopped asking me for CSVs at 11pm. That alone is worth it.", "name": "Marcus Reed", "role": "CTO, Trailmix", "logo": "Trailmix", "order": 2},
    {"quote": "A/B tested 4 paywalls in a week. Found one that pumped conversion 22%. Wild.", "name": "Priya Shah", "role": "Head of Growth, Pixelate", "logo": "Pixelate", "order": 3},
    {"quote": "I quit my day job 11 months after switching. Not a coincidence.", "name": "Sam Ortiz", "role": "Founder, CardStack", "logo": "CardStack", "order": 4},
    {"quote": "The refund automation alone paid for the whole product. Twice.", "name": "Jess Kim", "role": "Ops Lead, Dipseay", "logo": "Dipseay", "order": 5},
    {"quote": "Their docs are shorter than most tweets. Which is a compliment.", "name": "Leo Park", "role": "iOS Dev, VSCOpy", "logo": "VSCOpy", "order": 6},
]

CASE_STUDIES = [
    {"company": "Runna clone", "metric": "30x", "label": "year-over-year growth", "color": "lime", "blurb": "How a running app grew from 4K to 120K subs in 12 months.", "order": 1},
    {"company": "Pixelate", "metric": "+22%", "label": "paywall conversion", "color": "coral", "blurb": "Two experiments. One winner. A big fat bump.", "order": 2},
    {"company": "Dipseay", "metric": "-36%", "label": "refund rate", "color": "sky", "blurb": "Automated refunds saved the whole finance team.", "order": 3},
    {"company": "HolyStream", "metric": "80%", "label": "revenue from marketing", "color": "lime", "blurb": "The single dashboard that runs their whole business.", "order": 4},
    {"company": "Notely", "metric": "6000hrs", "label": "engineer time saved", "color": "coral", "blurb": "What a small team does with all that reclaimed time.", "order": 5},
    {"company": "CardStack", "metric": "1 year", "label": "to quit the day job", "color": "sky", "blurb": "From weekend side project to full-time income.", "order": 6},
]

BLOG_POSTS = [
    {"tag": "Growth", "title": "The 5-second rule for paywalls that convert", "mins": 6, "date": "Jul 12, 2025", "order": 1},
    {"tag": "Engineering", "title": "Why we ditched server-driven UI (and came back)", "mins": 9, "date": "Jul 8, 2025", "order": 2},
    {"tag": "Marketing", "title": "Cohort payback: the only KPI that matters", "mins": 4, "date": "Jul 3, 2025", "order": 3},
    {"tag": "Product", "title": "A visual guide to subscription lifecycles", "mins": 12, "date": "Jun 27, 2025", "order": 4},
    {"tag": "Growth", "title": "How Runna clone hit 30x growth in a year", "mins": 7, "date": "Jun 20, 2025", "order": 5},
    {"tag": "Engineering", "title": "Building a refund automation that pays for itself", "mins": 5, "date": "Jun 14, 2025", "order": 6},
]

PRICING_TIERS = [
    {
        "name": "Starter", "price": "$0", "tag": "Free + 3% of revenue",
        "plain": "Free forever. We take 3% of what you make so we can keep the lights on.",
        "features": ["Unlimited MTR", "All core features", "Community support", "Unlimited apps", "3% fee on tracked revenue"],
        "cta": "Start free", "highlight": False, "order": 1,
    },
    {
        "name": "Pro", "price": "$4.99", "tag": "per month + 1% of revenue",
        "plain": "Pay a tiny monthly fee, we drop our cut to 1%. Pays for itself once you cross ~$250/mo.",
        "features": ["Everything in Starter", "Only 1% fee (save 2%)", "Paywalls + Experiments", "All 80+ integrations", "Priority email support", "Advanced analytics"],
        "cta": "Subscribe $4.99/mo", "highlight": True, "order": 2,
    },
    {
        "name": "Enterprise", "price": "Let's chat", "tag": "Custom",
        "plain": "For companies that need SLAs, SSO, and a phone number that works.",
        "features": ["Custom volume pricing", "Dedicated Slack channel", "SSO + SAML", "99.99% uptime SLA", "Solutions engineer"],
        "cta": "Talk to us", "highlight": False, "order": 3,
    },
]

FAQS = [
    {"q": "Wait, why is this better than RevenueCat?", "a": "Same superpowers, friendlier docs, cheaper on volume, and a support team that actually replies. Also, way less jargon.", "order": 1},
    {"q": "How long does setup take?", "a": "About one coffee. The SDK is 4 lines. Seriously.", "order": 2},
    {"q": "What platforms are supported?", "a": "iOS, Android, React Native, Flutter, Web (Stripe + Paddle), Roku, Amazon. If it plays a paywall, we support it.", "order": 3},
    {"q": "Do I have to move all my data?", "a": "Nope. We have a zero-downtime migration tool. Keep your subscribers, keep your history, no drama.", "order": 4},
    {"q": "Is my customer data safe?", "a": "SOC 2 Type II, GDPR, CCPA. We take security seriously so you do not have to think about it.", "order": 5},
    {"q": "What if I need help?", "a": "Free plan gets community + docs. Pro gets email in 12h. Enterprise gets a shared Slack channel with real engineers.", "order": 6},
]

STATS = [
    {"value": "140K+", "label": "Apps we power", "order": 1},
    {"value": "4B+", "label": "API zaps per day", "order": 2},
    {"value": "$18B+", "label": "Money moved", "order": 3},
    {"value": "99.99%", "label": "Uptime, no drama", "order": 4},
]

SEED_MAP = {
    "testimonials": TESTIMONIALS,
    "case_studies": CASE_STUDIES,
    "blog_posts": BLOG_POSTS,
    "pricing_tiers": PRICING_TIERS,
    "faqs": FAQS,
    "stats": STATS,
}
