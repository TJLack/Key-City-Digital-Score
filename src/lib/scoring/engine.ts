import type {
  BusinessInfo,
  BusinessGoals,
  ScorecardData,
  CategoryScore,
  RankingRow,
  MissedRevenueData,
  ProjectedGrowth,
} from '@/types'
import { getGrade, getScoreLabel } from '@/lib/utils'
import { SCORING_WEIGHTS, STATUS_THRESHOLDS, PATH_THRESHOLDS } from './weights'
import { getKeywordsForService } from '@/lib/mock-data/keywords'
import { generateCompetitors } from '@/lib/mock-data/competitors'
import { getGrowthPlan } from '@/lib/mock-data/recommendations'

// Seeded random to generate consistent scores per business
function seededRandom(seed: string): () => number {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash
  }
  let s = Math.abs(hash)
  return function () {
    s = (s * 1664525 + 1013904223) & 0xffffffff
    return Math.abs(s) / 0xffffffff
  }
}

function getCategoryStatus(score: number): CategoryScore['status'] {
  if (score >= STATUS_THRESHOLDS.strong) return 'strong'
  if (score >= STATUS_THRESHOLDS.average) return 'average'
  if (score >= STATUS_THRESHOLDS.needsWork) return 'needs-work'
  return 'critical'
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val))
}

function generateCategoryScores(
  info: BusinessInfo,
  rng: () => number
): CategoryScore[] {
  const hasWebsite = !!info.websiteUrl
  const hasGBP = !!info.googleBusinessUrl
  const doesSEO = info.currentMarketing.seo
  const doesGoogleAds = info.currentMarketing.googleAds
  const doesMetaAds = info.currentMarketing.metaAds
  const doesSocial = info.currentMarketing.socialMedia
  const doesEmailSms = info.currentMarketing.emailSms

  // Website score
  const websiteBase = 40 + Math.floor(rng() * 30) // 40–70
  const websiteScore = clamp(
    websiteBase + (hasWebsite ? 10 : -15) + (doesSEO ? 5 : 0),
    5, 100
  )

  // SEO score
  const seoBase = 30 + Math.floor(rng() * 30) // 30–60
  const seoScore = clamp(
    seoBase + (doesSEO ? 15 : 0) + (hasWebsite ? 0 : -10),
    5, 100
  )

  // Google Maps / GBP score
  const mapsBase = 25 + Math.floor(rng() * 30) // 25–55
  const mapsScore = clamp(
    mapsBase + (hasGBP ? 20 : 0) + (doesSEO ? 10 : 0),
    5, 100
  )

  // Reviews score
  const reviewsBase = 35 + Math.floor(rng() * 30) // 35–65
  const reviewsScore = clamp(
    reviewsBase + (doesEmailSms ? 10 : 0) + (hasGBP ? 5 : 0),
    5, 100
  )

  // Social media score
  const socialBase = 20 + Math.floor(rng() * 30) // 20–50
  const socialScore = clamp(
    socialBase + (doesSocial ? 15 : 0),
    5, 100
  )

  // Conversion score
  const conversionBase = 30 + Math.floor(rng() * 30) // 30–60
  const conversionScore = clamp(
    conversionBase + (hasWebsite ? 10 : -15) + (doesEmailSms ? 5 : 0),
    5, 100
  )

  // Paid Ads score
  const adsBase = 20 + Math.floor(rng() * 25) // 20–45
  const adsScore = clamp(
    adsBase + (doesGoogleAds ? 20 : 0) + (doesMetaAds ? 10 : 0),
    5, 100
  )

  // Trust/Authority score
  const trustBase = 25 + Math.floor(rng() * 30) // 25–55
  const trustScore = clamp(
    trustBase + (hasGBP ? 10 : 0) + (doesEmailSms ? 5 : 0) + (hasWebsite ? 5 : 0),
    5, 100
  )

  const categories: CategoryScore[] = [
    {
      category: 'Website Performance',
      score: websiteScore,
      status: getCategoryStatus(websiteScore),
      explanation: hasWebsite
        ? websiteScore >= 65
          ? 'Your website shows good technical fundamentals but has room to convert better.'
          : 'Your website exists but is likely missing key conversion elements and SEO structure.'
        : 'No website detected. This is the single biggest blocker to online growth.',
      priority: websiteScore < 55 ? 'high' : 'medium',
      whyItMatters:
        'Your website is your 24/7 salesperson. It either converts visitors into calls — or it loses them to competitors.',
      nextStep: hasWebsite
        ? 'Audit your site for speed, mobile optimization, and conversion rate. Add a click-to-call button above the fold.'
        : 'Build a professional website with your services, service area, and contact form as your top priority.',
    },
    {
      category: 'Local SEO',
      score: seoScore,
      status: getCategoryStatus(seoScore),
      explanation: doesSEO
        ? 'You have some SEO investment but there are likely gaps in local targeting and content.'
        : 'No active SEO strategy means competitors are claiming the top spots while you stay invisible.',
      priority: seoScore < 55 ? 'high' : 'medium',
      whyItMatters:
        'Local SEO drives 70%+ of home service leads. Ranking for your primary service in your city means free, consistent leads every month.',
      nextStep: doesSEO
        ? 'Audit your local citations, build location-specific landing pages, and create content around your top keywords.'
        : 'Start with citation building, on-page optimization, and targeting your top 3 keywords in your primary city.',
    },
    {
      category: 'Google Maps / GBP',
      score: mapsScore,
      status: getCategoryStatus(mapsScore),
      explanation: hasGBP
        ? mapsScore >= 60
          ? 'Your Google Business Profile is active but not fully optimized for the map pack.'
          : 'Your GBP needs significant work to compete for the top 3 map pack positions.'
        : 'No verified Google Business Profile found. You are completely invisible in the local map pack.',
      priority: mapsScore < 60 ? 'high' : 'low',
      whyItMatters:
        'The Google Maps 3-pack drives 33% of all local search clicks. Being absent means your competitors are getting those calls instead.',
      nextStep: hasGBP
        ? 'Add 15+ photos, complete every section, and start posting weekly Google updates with your recent jobs.'
        : 'Claim, verify, and fully optimize your Google Business Profile this week.',
    },
    {
      category: 'Reviews & Reputation',
      score: reviewsScore,
      status: getCategoryStatus(reviewsScore),
      explanation:
        reviewsScore >= 65
          ? 'You have a decent review presence but could benefit from a more systematic approach to collecting reviews.'
          : 'Your review count and/or rating is likely hurting your map pack visibility and conversion rate.',
      priority: reviewsScore < 55 ? 'high' : 'medium',
      whyItMatters:
        'Businesses with 50+ Google reviews see 4x more clicks than those with under 10. Reviews are your most powerful free marketing asset.',
      nextStep:
        'Set up an automated review request sequence that triggers 24 hours after job completion via text and email.',
    },
    {
      category: 'Social Media Presence',
      score: socialScore,
      status: getCategoryStatus(socialScore),
      explanation: doesSocial
        ? 'You are posting on social media but may not be using it strategically to drive leads.'
        : 'No active social presence means missed opportunities for brand awareness and retargeting audiences.',
      priority: socialScore < 45 ? 'medium' : 'low',
      whyItMatters:
        'Social media builds brand recognition in your service area and feeds your retargeting audiences for paid ads.',
      nextStep: doesSocial
        ? 'Create a content calendar with before/after photos, Google review highlights, and seasonal promotions.'
        : 'Start posting 2-3 times per week on Facebook and Instagram with project photos and local tips.',
    },
    {
      category: 'Lead Conversion',
      score: conversionScore,
      status: getCategoryStatus(conversionScore),
      explanation:
        conversionScore >= 65
          ? 'Your conversion setup is decent, but there are likely untapped improvements in follow-up and nurturing.'
          : 'Your conversion process has significant gaps — leads are likely falling through the cracks.',
      priority: conversionScore < 55 ? 'high' : 'medium',
      whyItMatters:
        'A 10% improvement in conversion rate doubles your revenue without spending a dollar more on advertising.',
      nextStep:
        'Add live chat or a text-back widget to your site, and set up an automated follow-up sequence for missed calls and form submissions.',
    },
    {
      category: 'Paid Advertising',
      score: adsScore,
      status: getCategoryStatus(adsScore),
      explanation:
        doesGoogleAds || doesMetaAds
          ? 'You are running paid ads but there are likely optimization opportunities to reduce cost-per-lead.'
          : 'No paid advertising means you are relying entirely on organic traffic and word-of-mouth.',
      priority: adsScore < 40 ? 'medium' : 'low',
      whyItMatters:
        'Google Ads can generate immediate, high-intent leads while your organic strategy builds. Many service businesses see a 3-10x ROAS.',
      nextStep:
        doesGoogleAds || doesMetaAds
          ? 'Audit your campaign structure, add negative keywords, and create dedicated landing pages for each ad group.'
          : 'Start with Google Local Services Ads for instant visibility at the top of search results.',
    },
    {
      category: 'Trust & Authority',
      score: trustScore,
      status: getCategoryStatus(trustScore),
      explanation:
        trustScore >= 65
          ? 'You have good trust signals in place. Focus on amplifying them across all channels.'
          : 'Your trust signals are weak — prospects are likely choosing competitors who display more credibility.',
      priority: trustScore < 50 ? 'medium' : 'low',
      whyItMatters:
        'Home service buyers are making trust-based decisions. Displaying licenses, insurance, guarantees, and awards directly increases conversion.',
      nextStep:
        'Add your license number, insurance badges, years in business, and any awards/certifications to your website homepage.',
    },
  ]

  return categories
}

function generateRankingGrid(
  info: BusinessInfo,
  rng: () => number
): RankingRow[] {
  const keywords = getKeywordsForService(info.primaryService).slice(0, 6)
  const { city } = info

  return keywords.map((keyword) => {
    const rand = rng()
    let rankingStatus: RankingRow['rankingStatus']
    let organicPosition: string
    let mapPack: boolean
    let pageQuality: RankingRow['pageQuality']
    let opportunityLevel: RankingRow['opportunityLevel']

    if (rand < 0.25) {
      rankingStatus = 'ranking'
      organicPosition = `#${Math.floor(rng() * 8) + 1}`
      mapPack = rng() > 0.4
      pageQuality = rng() > 0.5 ? 'high' : 'medium'
      opportunityLevel = rng() > 0.6 ? 'low' : 'medium'
    } else if (rand < 0.55) {
      rankingStatus = 'low-rank'
      organicPosition = `#${Math.floor(rng() * 30) + 11}`
      mapPack = false
      pageQuality = rng() > 0.5 ? 'medium' : 'low'
      opportunityLevel = rng() > 0.4 ? 'high' : 'medium'
    } else {
      rankingStatus = 'not-ranking'
      organicPosition = 'Not ranking'
      mapPack = false
      pageQuality = 'none'
      opportunityLevel = 'high'
    }

    return {
      keyword: `${keyword} ${city}`,
      city,
      rankingStatus,
      organicPosition,
      mapPack,
      pageQuality,
      opportunityLevel,
    }
  })
}

function generateMissedRevenue(
  info: BusinessInfo,
  overallScore: number
): MissedRevenueData {
  const monthlyLeads = info.monthlyLeads ? parseInt(info.monthlyLeads) : 15
  const avgJobValue = info.averageJobValue ? parseInt(info.averageJobValue) : 800

  // The lower the score, the more leads they're missing
  const missedLeadMultiplier = overallScore < 40 ? 2.5 : overallScore < 60 ? 1.8 : 1.2
  const missedLeadsPerMonth = Math.round(monthlyLeads * missedLeadMultiplier)

  // Assume 35% close rate on missed leads
  const closeRate = 0.35
  const missedBookedJobs = Math.round(missedLeadsPerMonth * closeRate)

  const missedRevenueMin = missedBookedJobs * avgJobValue
  const missedRevenueMax = missedBookedJobs * avgJobValue * 1.4

  const explanation = `Based on your current lead volume of ~${monthlyLeads} leads/month and an average job value of $${avgJobValue.toLocaleString()}, ` +
    `our analysis suggests your digital gaps are causing approximately ${missedLeadsPerMonth} missed inquiries per month. ` +
    `At a 35% close rate, that translates to ${missedBookedJobs} missed booked jobs per month.`

  return {
    missedLeadsPerMonth,
    missedBookedJobs,
    missedRevenueMin,
    missedRevenueMax,
    explanation,
  }
}

function generateSummary(info: BusinessInfo, score: number, grade: string): string {
  const service = info.primaryService
  const city = info.city

  if (score >= 75) {
    return `${info.businessName} has a solid digital presence for ${service} in ${city}. You are outperforming most local competitors, but there are specific areas where targeted improvements could significantly increase your lead volume and revenue.`
  }
  if (score >= 55) {
    return `${info.businessName} has an average online presence for ${service} in ${city}. While you have some fundamentals in place, key gaps in your local visibility are costing you leads every month that are going directly to competitors.`
  }
  if (score >= 40) {
    return `${info.businessName}'s digital presence for ${service} in ${city} is below average and actively hurting your growth. Multiple critical gaps exist that need to be addressed urgently to stay competitive in your local market.`
  }
  return `${info.businessName} is in a critical position online for ${service} in ${city}. Without urgent action on the fundamentals, competitors are capturing the vast majority of potential customers who could be calling you instead.`
}

function generateTopGaps(categories: CategoryScore[]): string[] {
  return categories
    .filter((c) => c.status === 'critical' || c.status === 'needs-work')
    .sort((a, b) => a.score - b.score)
    .slice(0, 4)
    .map((c) => `${c.category}: ${c.explanation.split('.')[0]}`)
}

function generateTopStrengths(categories: CategoryScore[]): string[] {
  return categories
    .filter((c) => c.status === 'strong' || c.status === 'average')
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((c) => `${c.category}: Score of ${c.score}/100`)
}

function generateFastestWin(info: BusinessInfo, categories: CategoryScore[]): string {
  const city = info.city
  const service = info.primaryService.toLowerCase()
  const keyword = info.topKeywords?.[0] || `${service} ${city}`

  // Find the lowest-scoring high-priority area
  const highPriority = categories
    .filter((c) => c.priority === 'high')
    .sort((a, b) => a.score - b.score)[0]

  const mapsScore = categories.find((c) => c.category === 'Google Maps / GBP')?.score ?? 50
  const seoScore = categories.find((c) => c.category === 'Local SEO')?.score ?? 50
  const conversionScore = categories.find((c) => c.category === 'Lead Conversion')?.score ?? 50

  if (!info.googleBusinessUrl && mapsScore < 60) {
    return `Claim and fully optimize your Google Business Profile for "${keyword}" — businesses that complete their GBP see up to 70% more calls from local searches within 30 days.`
  }
  if (mapsScore < 60) {
    return `Optimize your Google Business Profile and target "${keyword}" as your primary keyword — this is your fastest path to more local map pack visibility and inbound calls.`
  }
  if (seoScore < 50 && highPriority?.category === 'Local SEO') {
    return `Add a dedicated service page targeting "${keyword}" with your city, service area, and a strong call-to-action — this single page could start ranking within 30–60 days.`
  }
  if (conversionScore < 55) {
    return `Add a click-to-call button and a short contact form above the fold on your website — this one change typically increases inbound calls by 20–40% without any ad spend.`
  }
  return `Increase your Google review count by sending a simple text follow-up after every job — businesses with 50+ reviews get 4x more clicks than those with under 10.`
}

function generateProjectedGrowth(
  info: BusinessInfo,
  overallScore: number,
  missedRevenue: MissedRevenueData
): ProjectedGrowth {
  const avgJobValue = info.averageJobValue ? parseInt(info.averageJobValue) : 800
  const currentLeads = info.monthlyLeads ? parseInt(info.monthlyLeads) : 15

  // Conservative improvement projections based on score gap
  const scoreGap = 100 - overallScore
  const leadsMultiplier = scoreGap > 50 ? 2.2 : scoreGap > 30 ? 1.7 : 1.3

  const projectedNewLeadsPerMonth = Math.round(currentLeads * leadsMultiplier) - currentLeads
  const closeRate = 0.35
  const newJobs = Math.round(projectedNewLeadsPerMonth * closeRate)
  const projectedRevenueMin = newJobs * avgJobValue
  const projectedRevenueMax = Math.round(newJobs * avgJobValue * 1.5)

  // Determine which issues we'd fix based on their scores
  const issuesFixed = [
    !info.googleBusinessUrl ? 'Google Business Profile setup and optimization' : 'Google Maps ranking improvements',
    !info.currentMarketing.seo ? 'Local SEO foundation and keyword targeting' : 'Advanced local SEO and content strategy',
    'Website conversion optimization (CTAs, trust signals, mobile)',
    'Review generation system',
    overallScore < 50 ? 'Citation building and local authority' : 'Competitor gap analysis and positioning',
  ]

  return {
    issuesFixed,
    projectedNewLeadsPerMonth,
    projectedRevenueMin,
    projectedRevenueMax,
    timeframe: overallScore < 45 ? '60–90 days' : '30–60 days',
    note: 'These are projected estimates based on typical results for similar businesses in your market and score range. Results vary by market competitiveness and execution speed.',
  }
}

export function generateScorecard(
  businessInfo: BusinessInfo,
  goals: BusinessGoals
): ScorecardData {
  // Create a seeded RNG so scores are deterministic per business
  const seed = `${businessInfo.businessName}${businessInfo.email}${businessInfo.city}`
  const rng = seededRandom(seed)

  // Generate category scores
  const categoryScores = generateCategoryScores(businessInfo, rng)

  // Calculate weighted overall score
  const weights = [
    SCORING_WEIGHTS.website,
    SCORING_WEIGHTS.seo,
    SCORING_WEIGHTS.googleMaps,
    SCORING_WEIGHTS.reviews,
    SCORING_WEIGHTS.social,
    SCORING_WEIGHTS.conversion,
    SCORING_WEIGHTS.paidAds,
    SCORING_WEIGHTS.trustAuthority,
  ]

  const overallScore = Math.round(
    categoryScores.reduce((acc, cat, i) => acc + cat.score * weights[i], 0)
  )

  const grade = getGrade(overallScore)
  const label = getScoreLabel(overallScore)
  const summary = generateSummary(businessInfo, overallScore, grade)
  const topGaps = generateTopGaps(categoryScores)
  const topStrengths = generateTopStrengths(categoryScores)

  // Determine recommended path
  const recommendedPath =
    overallScore >= PATH_THRESHOLDS.domination
      ? 'domination'
      : overallScore >= PATH_THRESHOLDS.growth
      ? 'growth'
      : 'basics'

  // Generate ranking grid
  const rankingGrid = generateRankingGrid(businessInfo, rng)

  // Generate competitor data
  const websiteScore = categoryScores[0].score
  const seoScore = categoryScores[1].score
  const competitors = generateCompetitors(
    businessInfo.primaryService,
    overallScore,
    websiteScore,
    seoScore
  )

  // Add "you" to the competitor list
  const allCompetitors = [
    {
      name: businessInfo.businessName,
      isYou: true,
      overallScore,
      websiteScore,
      seoScore,
      reviewCount: Math.floor(rng() * 40) + 5,
      avgRating: parseFloat((3.8 + rng() * 0.8).toFixed(1)),
      mapPackPresence: !!businessInfo.googleBusinessUrl && rng() > 0.5,
      adPresence: businessInfo.currentMarketing.googleAds || businessInfo.currentMarketing.metaAds,
    },
    ...competitors,
  ]

  // Generate missed revenue
  const missedRevenue = generateMissedRevenue(businessInfo, overallScore)

  // Generate growth plan
  const growthPlan = getGrowthPlan(businessInfo.primaryService, overallScore)

  const fastestWin = generateFastestWin(businessInfo, categoryScores)
  const projectedGrowth = generateProjectedGrowth(businessInfo, overallScore, missedRevenue)

  return {
    businessInfo,
    goals,
    overallScore,
    grade,
    label,
    summary,
    topGaps,
    topStrengths,
    categoryScores,
    rankingGrid,
    competitors: allCompetitors,
    missedRevenue,
    growthPlan,
    recommendedPath,
    fastestWin,
    projectedGrowth,
  }
}
