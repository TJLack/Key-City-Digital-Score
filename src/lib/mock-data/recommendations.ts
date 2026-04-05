import type { GrowthPlanItem } from '@/types'

// Base recommendations that apply to all home service businesses
export const baseRecommendations: GrowthPlanItem[] = [
  {
    priority: 1,
    title: 'Fix Your Google Business Profile',
    description: 'Your GBP is the #1 driver of local leads. Most competitors are already optimized here.',
    items: [
      'Claim and verify your Google Business Profile',
      'Add 15+ high-quality photos of your team & work',
      'Fill out every section including services, hours, and description',
      'Enable messaging and Q&A responses',
      'Set up weekly Google posts with offers or project highlights',
    ],
    timeframe: 'Week 1–2',
    impact: 'high',
  },
  {
    priority: 2,
    title: 'Build a Review Generation System',
    description: 'Reviews are social proof. Businesses with 50+ reviews get 4x more clicks in the map pack.',
    items: [
      'Create a review request template (SMS + email)',
      'Send review requests within 24 hours of job completion',
      'Use a QR code on invoices pointing to your Google review link',
      'Respond to every review — positive and negative',
      'Target 5+ new reviews per month',
    ],
    timeframe: 'Week 2–3',
    impact: 'high',
  },
  {
    priority: 3,
    title: 'Launch a Lead-Converting Website',
    description: 'Your website should turn visitors into calls. Most service websites lose 60%+ of potential leads.',
    items: [
      'Add click-to-call button above the fold',
      'Include a simple contact/quote form on every page',
      'Add trust signals: licenses, insurance, reviews, years in business',
      'Create a dedicated page for each service you offer',
      'Optimize page speed — every second of load time costs leads',
    ],
    timeframe: 'Week 2–4',
    impact: 'high',
  },
  {
    priority: 4,
    title: 'Start Local SEO Fundamentals',
    description: 'Ranking locally for your primary service can generate 10-30 inbound leads per month at zero ad cost.',
    items: [
      'Submit business to 50+ local directories (Yelp, BBB, Angi, etc.)',
      'Make sure NAP (Name, Address, Phone) is consistent everywhere',
      'Optimize title tags and meta descriptions with local keywords',
      'Create location-specific landing pages for each city you serve',
      'Build 5+ local backlinks from chambers, partners, or press',
    ],
    timeframe: 'Month 1–2',
    impact: 'high',
  },
  {
    priority: 5,
    title: 'Launch Google Local Services Ads',
    description: 'LSAs show up at the very top of search results with a "Google Guaranteed" badge — instant credibility.',
    items: [
      'Apply for Google Guaranteed badge for your service category',
      'Pass the background check and verification process',
      'Set your service area and budget',
      'Optimize your LSA profile with photos and reviews',
      'Monitor leads and dispute invalid ones for refunds',
    ],
    timeframe: 'Month 1',
    impact: 'high',
  },
  {
    priority: 6,
    title: 'Activate Your Social Media Presence',
    description: 'Consistent social proof builds trust and feeds your remarketing audiences.',
    items: [
      'Post before/after project photos weekly on Facebook and Instagram',
      'Create a Google review highlight post monthly',
      'Run a simple Facebook retargeting campaign to website visitors',
      'Share seasonal tips and educational content to build authority',
      'Use Reels/TikTok for behind-the-scenes content',
    ],
    timeframe: 'Month 1–2',
    impact: 'medium',
  },
]

// Service-specific recommendations
export const serviceRecommendations: Record<string, GrowthPlanItem> = {
  'Roofing': {
    priority: 0,
    title: 'Dominate Storm Season Lead Gen',
    description: 'Roofing is hyper-seasonal. Having a storm response system means you capture leads at peak demand.',
    items: [
      'Set up weather-triggered Google Ads that launch automatically after hail/wind events',
      'Create a "Storm Damage?" landing page with insurance claim guidance',
      'Partner with a local public adjuster for referrals',
      'Build a door-to-door post-storm canvassing process',
      'Create storm damage video content for YouTube SEO',
    ],
    timeframe: 'Before storm season',
    impact: 'high',
  },
  'HVAC': {
    priority: 0,
    title: 'Build a Recurring Revenue Base',
    description: 'HVAC businesses with maintenance agreements earn 2-3x more per customer over their lifetime.',
    items: [
      'Create a maintenance plan (spring/fall tune-ups) with a monthly fee',
      'Build an email sequence that sells maintenance plans to past customers',
      'Promote your plan with Google Ads in March and September',
      'Train techs to present maintenance plans on every service call',
      'Offer a "priority service" benefit to plan members',
    ],
    timeframe: 'Month 2–3',
    impact: 'high',
  },
  'Plumbing': {
    priority: 0,
    title: 'Capture Emergency Plumbing Traffic',
    description: '80% of plumbing calls are emergency-driven. Being #1 for emergency keywords means maximum volume.',
    items: [
      'Bid on emergency plumbing keywords in Google Ads 24/7',
      'Create an "Emergency Plumber" landing page optimized for your area',
      'Get a tracked phone number just for emergency ads',
      'Set up call forwarding so emergencies never go unanswered',
      'Add "24/7 Emergency Service" prominently on your website and GBP',
    ],
    timeframe: 'Week 1–2',
    impact: 'high',
  },
  'Foundation Repair': {
    priority: 0,
    title: 'Educate to Build Trust and Convert',
    description: 'Foundation repair is a high-anxiety, high-ticket purchase. Education builds trust and improves close rates.',
    items: [
      'Create a "Foundation Warning Signs" guide to capture lead emails',
      'Build an SEO content hub around foundation cracks, settling, and waterproofing',
      'Add a foundation inspection booking tool to your website',
      'Use video walkthroughs of repairs to demonstrate expertise',
      'Set up a follow-up sequence for leads who don\'t book immediately',
    ],
    timeframe: 'Month 1–2',
    impact: 'high',
  },
}

export function getGrowthPlan(service: string, score: number): GrowthPlanItem[] {
  const plan = [...baseRecommendations]

  // Add service-specific recommendation at the top if it exists
  if (serviceRecommendations[service]) {
    plan.unshift(serviceRecommendations[service])
    // Re-number priorities
    plan.forEach((item, i) => { item.priority = i + 1 })
  }

  // If score is low, prioritize more fundamental items
  if (score < 40) {
    return plan.slice(0, 4)
  }
  if (score < 60) {
    return plan.slice(0, 5)
  }

  return plan.slice(0, 6)
}
