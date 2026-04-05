export interface BusinessInfo {
  businessName: string
  ownerName: string
  email: string
  phone: string
  websiteUrl: string
  googleBusinessUrl?: string
  city: string
  state: string
  primaryService: string
  secondaryServices: string[]
  topKeywords: string[]
  monthlyMarketingBudget: string
  monthlyAdSpend: string
  monthlyLeads?: string
  averageJobValue?: string
  currentMarketing: {
    seo: boolean
    googleAds: boolean
    metaAds: boolean
    socialMedia: boolean
    emailSms: boolean
  }
  biggestFrustration: string
}

export interface BusinessGoals {
  wantsMore: string[]
  timeframe: string
  teamSize?: string
  serviceAreaSize: string
}

export interface ScorecardData {
  businessInfo: BusinessInfo
  goals: BusinessGoals
  overallScore: number
  grade: 'A' | 'B' | 'C' | 'D' | 'F'
  label: string
  summary: string
  topGaps: string[]
  topStrengths: string[]
  categoryScores: CategoryScore[]
  rankingGrid: RankingRow[]
  competitors: CompetitorData[]
  missedRevenue: MissedRevenueData
  growthPlan: GrowthPlanItem[]
  recommendedPath: 'basics' | 'growth' | 'domination'
  fastestWin: string
  projectedGrowth: ProjectedGrowth
}

export interface CategoryScore {
  category: string
  score: number
  status: 'strong' | 'average' | 'needs-work' | 'critical'
  explanation: string
  priority: 'high' | 'medium' | 'low'
  whyItMatters: string
  nextStep: string
}

export interface RankingRow {
  keyword: string
  city: string
  rankingStatus: 'ranking' | 'not-ranking' | 'low-rank'
  organicPosition: string
  mapPack: boolean
  pageQuality: 'high' | 'medium' | 'low' | 'none'
  opportunityLevel: 'high' | 'medium' | 'low'
  competitorOutranking?: string
}

export interface CompetitorData {
  name: string
  isYou?: boolean
  overallScore: number
  websiteScore: number
  seoScore: number
  reviewCount: number
  avgRating: number
  mapPackPresence: boolean
  adPresence: boolean
}

export interface MissedRevenueData {
  missedLeadsPerMonth: number
  missedBookedJobs: number
  missedRevenueMin: number
  missedRevenueMax: number
  explanation: string
}

export interface GrowthPlanItem {
  priority: number
  title: string
  description: string
  items: string[]
  timeframe: string
  impact: 'high' | 'medium' | 'low'
}

export interface ProjectedGrowth {
  issuesFixed: string[]
  projectedNewLeadsPerMonth: number
  projectedRevenueMin: number
  projectedRevenueMax: number
  timeframe: string
  note: string
}

export type AppStep = 'landing' | 'business-info' | 'goals' | 'analyzing' | 'preview' | 'results'
