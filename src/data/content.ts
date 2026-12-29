import { asset } from '../lib/utils'

export type ServiceIcon = 'compass' | 'scissors' | 'calendar' | 'radar' | 'handshake'

export type Service = {
  id: string
  index: string
  icon: ServiceIcon
  titleLead: string
  titleAccent: string
  description: string
  tags: string[]
  theme: 'lime' | 'ink' | 'cream' | 'coral'
  span: string
}

export type Step = {
  index: string
  phase: string
  title: string
  description: string
  chips: string[]
}

export type CaseStudy = {
  name: string
  handle: string
  niche: string
  image: string
  alt: string
  quote: string
  followersFrom: string
  followersTo: string
  views: string
  deals: string
  period: string
}

export type Testimonial = {
  quote: string
  name: string
  handle: string
  niche: string
  avatar: string
  avatarPosition: string
  result: string
}

export type Plan = {
  name: string
  price: string
  priceNote: string
  tagline: string
  bestFor: string
  features: string[]
  cta: string
  featured?: boolean
  theme: 'cream' | 'ink' | 'lime'
}

export type Faq = {
  question: string
  answer: string
}

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Results', href: '#results' },
  { label: 'Plans', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const heroStats = [
  { value: 120, decimals: 0, suffix: '+', label: 'rising creators on the roster' },
  { value: 48, decimals: 0, suffix: 'M+', label: 'organic views generated in 2025' },
  { value: 92, decimals: 0, suffix: '%', label: 'of creators grow within 90 days' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'average creator rating' },
]

export const marqueeItems = [
  'Content strategy',
  'Short-form editing',
  'Account management',
  'Brand partnerships',
  'Trend reporting',
  'Creator positioning',
]

export const soloProblems = [
  'Posting whenever inspiration strikes — then vanishing for a week',
  'Chasing trends that have nothing to do with your niche',
  'Guessing which hook worked, then repeating it wrong',
  'Waiting for brands to magically slide into your DMs',
]

export const trothWins = [
  'A clear content system built around your voice and your real life',
  'Hooks and formats tested with your audience, not borrowed blindly',
  'A posting cadence that stays consistent without burning you out',
  'Brand outreach and negotiation that lands real partnerships',
]

export const services: Service[] = [
  {
    id: 'strategy',
    index: '01',
    icon: 'compass',
    titleLead: 'A content strategy that sounds like ',
    titleAccent: 'you.',
    description:
      'No copy-paste playbooks. We find the angle only you can own, then turn it into pillars, hooks and a posting plan you can actually keep up with.',
    tags: ['Niche positioning', 'Content pillars', 'Hook bank', '90-day roadmap'],
    theme: 'lime',
    span: 'lg:col-span-7',
  },
  {
    id: 'editing',
    index: '02',
    icon: 'scissors',
    titleLead: 'Edits that hook in the first ',
    titleAccent: '1.5 seconds.',
    description:
      'Send us your raw footage and get back punchy, native-feeling TikToks — tight hooks, kinetic captions, timely sounds and pacing that stops the scroll.',
    tags: ['Hook-first edits', 'Kinetic captions', 'Sound matching'],
    theme: 'ink',
    span: 'lg:col-span-5',
  },
  {
    id: 'management',
    index: '03',
    icon: 'calendar',
    titleLead: 'Posting, captions & community — ',
    titleAccent: 'handled.',
    description:
      'We schedule every post for its best window, write captions that earn saves and searches, and warm up your comments while the algorithm is still watching.',
    tags: ['Smart scheduling', 'SEO captions', 'Community replies'],
    theme: 'cream',
    span: 'lg:col-span-4',
  },
  {
    id: 'insights',
    index: '04',
    icon: 'radar',
    titleLead: 'Trends spotted early. Numbers you ',
    titleAccent: 'get.',
    description:
      'A weekly trend brief tailored to your niche, plus a plain-English report showing what worked, what flopped and the one test to run next.',
    tags: ['Weekly trend brief', 'Plain-English report'],
    theme: 'coral',
    span: 'lg:col-span-4',
  },
  {
    id: 'partnerships',
    index: '05',
    icon: 'handshake',
    titleLead: 'Brand deals that fit ',
    titleAccent: 'your audience.',
    description:
      'We build your media kit, pitch you to brands your viewers will actually trust and help you negotiate partnerships without selling out.',
    tags: ['Media kit', 'Brand outreach', 'Deal support'],
    theme: 'cream',
    span: 'lg:col-span-4',
  },
]

export const niches = [
  'Food & recipes',
  'Fashion & thrift',
  'Beauty & skincare',
  'Fitness & wellness',
  'Lifestyle & home',
  'Gaming',
  'Study & career',
  'Comedy & skits',
  'Travel',
  'DIY & crafts',
]

export const steps: Step[] = [
  {
    index: '01',
    phase: 'Week 1',
    title: 'Deep-dive channel audit',
    description:
      "We study your last 50 posts, your niche, your competitors and your analytics to find what's already working — and what's quietly holding you back.",
    chips: ['Channel audit', 'Hook teardown', 'Competitor map'],
  },
  {
    index: '02',
    phase: 'Weeks 2–3',
    title: 'Build your growth playbook',
    description:
      "Together we define your positioning, content pillars, posting cadence and a 90-day roadmap. No cookie-cutter strategy — it's built around your face, voice and life.",
    chips: ['Positioning', 'Content pillars', '90-day roadmap'],
  },
  {
    index: '03',
    phase: 'Weeks 4–12',
    title: 'Create, post & iterate',
    description:
      'Your editor turns raw footage into scroll-stopping TikToks. We handle captions, scheduling and early community replies, then double down on what hits.',
    chips: ['8–12 edits / month', 'Managed posting', 'Weekly insights'],
  },
  {
    index: '04',
    phase: 'Day 90 & beyond',
    title: 'Scale your reach & get paid',
    description:
      'With a repeatable system and a growing audience, we pitch you to relevant brands, negotiate deals and keep raising your ceiling quarter after quarter.',
    chips: ['Brand outreach', 'Deal negotiation', 'Quarterly strategy'],
  },
]

export const caseStudies: CaseStudy[] = [
  {
    name: 'Zoe',
    handle: '@zoe.thrifts',
    niche: 'Fashion & thrift',
    image: asset('images/zoe.webp'),
    alt: 'Zoe, a fashion creator, filming an outfit video on her phone in a clothing studio',
    quote:
      'I went from posting outfits into the void to my first paid brand deal in ten weeks. I finally know why my videos work.',
    followersFrom: '1.9K',
    followersTo: '27.4K',
    views: '2.1M',
    deals: '5',
    period: '90 days',
  },
  {
    name: 'Nia',
    handle: '@nia.glows',
    niche: 'Beauty & skincare',
    image: asset('images/nia.webp'),
    alt: 'Nia, a beauty creator, filming a makeup tutorial at her vanity',
    quote:
      "TROTH didn't ask me to become someone else. They just made the real me make sense on the For You Page.",
    followersFrom: '4.6K',
    followersTo: '38.9K',
    views: '1.7M',
    deals: '4',
    period: '90 days',
  },
  {
    name: 'Jules',
    handle: '@jules.moves',
    niche: 'Fitness & wellness',
    image: asset('images/jules.webp'),
    alt: 'Jules, a fitness creator, filming a workout video in front of a phone on a tripod in a sunlit loft gym',
    quote:
      'The strategy is so clear. I film for two hours on Sunday and my whole week is handled. My only job is showing up.',
    followersFrom: '7.2K',
    followersTo: '51.3K',
    views: '3.4M',
    deals: '6',
    period: '90 days',
  },
]

export const testimonials: Testimonial[] = [
  {
    quote:
      "I spent two years posting every day and hoping. TROTH gave me a plan in week one — and by week ten I'd cut back my weekend job to one shift.",
    name: 'Maya',
    handle: '@maya.mornings',
    niche: 'Lifestyle',
    avatar: asset('images/maya.webp'),
    avatarPosition: '50% 28%',
    result: '+38K followers in 90 days',
  },
  {
    quote:
      "They didn't try to turn me into a generic influencer. They took what was already me and made it impossible to scroll past.",
    name: 'Zoe',
    handle: '@zoe.thrifts',
    niche: 'Fashion & thrift',
    avatar: asset('images/zoe.webp'),
    avatarPosition: '50% 27%',
    result: '5 brand deals in 90 days',
  },
  {
    quote:
      'I thought my niche was too crowded. My TROTH editor found a format nobody else was doing — and the first video with it did 1.2 million views.',
    name: 'Andre',
    handle: '@andre.eats',
    niche: 'Food & recipes',
    avatar: asset('images/andre.webp'),
    avatarPosition: '50% 30%',
    result: '1.2M views on one video',
  },
  {
    quote:
      "For the first time, I'm not guessing. I know what I'm posting, why it matters and what I'm testing next. It finally feels like running a real business.",
    name: 'Nia',
    handle: '@nia.glows',
    niche: 'Beauty & skincare',
    avatar: asset('images/nia.webp'),
    avatarPosition: '50% 30%',
    result: '4.6K → 38.9K followers',
  },
]

export const plans: Plan[] = [
  {
    name: 'Kickstart',
    price: '$249',
    priceNote: '/month',
    tagline: 'For creators finding their footing.',
    bestFor: '1K–5K followers',
    features: [
      '6 short-form edits per month',
      '1:1 strategy session each month',
      'Posting schedule + SEO captions',
      'Hook & trend bank',
      'Monthly performance recap',
    ],
    cta: 'Start with Kickstart',
    theme: 'cream',
  },
  {
    name: 'Momentum',
    price: '$549',
    priceNote: '/month',
    tagline: 'For creators ready to make this a business.',
    bestFor: '5K–25K followers',
    features: [
      'Everything in Kickstart',
      '12 short-form edits per month',
      'Full account management & posting',
      'Weekly strategy check-ins',
      'Brand pitch kit + outreach support',
      'Priority 48-hour turnaround',
    ],
    cta: 'Apply for Momentum',
    featured: true,
    theme: 'ink',
  },
  {
    name: 'Partner',
    price: 'Custom',
    priceNote: "let's talk",
    tagline: 'For creators who want a dedicated growth team.',
    bestFor: '25K+ followers',
    features: [
      'Everything in Momentum',
      'Dedicated creator manager',
      'Paid boosting & Spark Ads strategy',
      'Brand deal negotiation & review',
      'Quarterly shoot planning',
      'Same-week priority production',
    ],
    cta: 'Inquire about Partner',
    theme: 'lime',
  },
]

export const faqs: Faq[] = [
  {
    question: 'Do I need a big following to apply?',
    answer:
      "Nope. TROTH was built for creators with roughly 1K–50K followers. If you're just under 1K but posting consistently, apply anyway — we'd rather back momentum than a number.",
  },
  {
    question: 'What niches do you work with?',
    answer:
      "Food, fashion, beauty, fitness, lifestyle, gaming, education, comedy — if it's short-form and you're willing to show up on camera, we can build a strategy around it. And if we're not the right fit, we'll tell you honestly.",
  },
  {
    question: 'How much filming do I need to do?',
    answer:
      "You film the raw footage; we handle the rest. Most creators set aside one 2–3 hour batch session per week. We'll give you a shot list and hooks in advance, so you're never staring at a blank camera roll.",
  },
  {
    question: 'How fast will I see results?',
    answer:
      "Most creators feel clearer direction within the first 30 days and see meaningful growth by day 60–90. Virality can't be guaranteed, but a stronger system, better hooks and consistent posting absolutely can.",
  },
  {
    question: 'Do you take a cut of my brand deals?',
    answer:
      "No. You keep 100% of your brand deal income. Our monthly plans cover strategy, editing, management and outreach support — there are no hidden commissions.",
  },
  {
    question: 'What if I am camera shy?',
    answer:
      "You don't need to be an extrovert to win on TikTok. We'll lean into your natural style — faceless, voiceover, POV, talking head or cinematic — and build formats that feel comfortable for you.",
  },
  {
    question: 'Can I cancel anytime?',
    answer:
      "Yes. Every plan is rolling month-to-month with 30 days' notice. No long-term contracts and no awkward breakup call. We'd obviously rather earn your stay, though.",
  },
]

export const planOptions = ['Not sure yet', 'Kickstart', 'Momentum', 'Partner']

export const followerOptions = ['Under 1K', '1K–5K', '5K–15K', '15K–50K', '50K+']

export const nicheOptions = [
  'Food & recipes',
  'Fashion & thrift',
  'Beauty & skincare',
  'Fitness & wellness',
  'Lifestyle & home',
  'Gaming',
  'Education & career',
  'Comedy & entertainment',
  'Travel',
  'Other',
]

export const goalOptions = [
  'Grow my followers',
  'Get more views & reach',
  'Land brand deals',
  'Build a consistent content system',
  'All of the above',
]

export const contactEmail = 'hello@troth.agency'
