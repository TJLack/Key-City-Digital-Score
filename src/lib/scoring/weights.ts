// Scoring weights for each category
// All weights should sum to 1.0

export const SCORING_WEIGHTS = {
  website: 0.18,
  seo: 0.20,
  googleMaps: 0.18,
  reviews: 0.15,
  social: 0.08,
  conversion: 0.10,
  paidAds: 0.06,
  trustAuthority: 0.05,
} as const

export type ScoringCategory = keyof typeof SCORING_WEIGHTS

// Status thresholds
export const STATUS_THRESHOLDS = {
  strong: 75,
  average: 55,
  needsWork: 40,
  // below 40 = critical
} as const

// Recommended path thresholds
export const PATH_THRESHOLDS = {
  domination: 75,
  growth: 50,
  // below 50 = basics
} as const
