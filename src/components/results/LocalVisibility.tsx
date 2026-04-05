'use client'

import { motion } from 'framer-motion'
import { MapPin, Star, MessageSquare, Eye } from 'lucide-react'
import { getScoreColor } from '@/lib/utils'
import type { ScorecardData } from '@/types'

interface LocalVisibilityProps {
  scorecard: ScorecardData
}

export default function LocalVisibility({ scorecard }: LocalVisibilityProps) {
  const mapsScore = scorecard.categoryScores.find((c) => c.category === 'Google Maps / GBP')
  const reviewsScore = scorecard.categoryScores.find((c) => c.category === 'Reviews & Reputation')
  const seoScore = scorecard.categoryScores.find((c) => c.category === 'Local SEO')

  const hasGBP = !!scorecard.businessInfo.googleBusinessUrl

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#f0f4ff] mb-1">
          Local Visibility Score
        </h2>
        <p className="text-[#8899bb] text-sm">
          How visible are you in your local market right now?
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Google Maps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#0e1422] border border-[#182035] rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#10b981]/20 border border-[#10b981]/30 flex items-center justify-center">
              <MapPin className="w-4 h-4 text-[#10b981]" />
            </div>
            <h3 className="font-semibold text-[#f0f4ff] text-sm">Google Maps</h3>
          </div>

          {mapsScore && (
            <>
              <div
                className="text-4xl font-black mb-1"
                style={{ color: getScoreColor(mapsScore.score) }}
              >
                {mapsScore.score}
                <span className="text-base font-normal text-[#8899bb]">/100</span>
              </div>
              <div
                className={`text-xs font-semibold mb-3 ${
                  mapsScore.status === 'strong' ? 'text-[#10b981]' :
                  mapsScore.status === 'average' ? 'text-[#1a6cf6]' :
                  mapsScore.status === 'needs-work' ? 'text-[#f59e0b]' :
                  'text-[#ef4444]'
                }`}
              >
                {mapsScore.status === 'strong' ? 'Strong' :
                 mapsScore.status === 'average' ? 'Average' :
                 mapsScore.status === 'needs-work' ? 'Needs Work' :
                 'Critical'}
              </div>
              <p className="text-xs text-[#8899bb] leading-relaxed">
                {hasGBP
                  ? 'Google Business Profile detected. Optimization level is being evaluated.'
                  : 'No Google Business Profile found. You are invisible in the map pack.'}
              </p>
            </>
          )}
        </motion.div>

        {/* Reviews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#0e1422] border border-[#182035] rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#f59e0b]/20 border border-[#f59e0b]/30 flex items-center justify-center">
              <Star className="w-4 h-4 text-[#f59e0b]" />
            </div>
            <h3 className="font-semibold text-[#f0f4ff] text-sm">Reviews</h3>
          </div>

          {reviewsScore && (
            <>
              <div
                className="text-4xl font-black mb-1"
                style={{ color: getScoreColor(reviewsScore.score) }}
              >
                {reviewsScore.score}
                <span className="text-base font-normal text-[#8899bb]">/100</span>
              </div>
              <div
                className={`text-xs font-semibold mb-3 ${
                  reviewsScore.status === 'strong' ? 'text-[#10b981]' :
                  reviewsScore.status === 'average' ? 'text-[#1a6cf6]' :
                  reviewsScore.status === 'needs-work' ? 'text-[#f59e0b]' :
                  'text-[#ef4444]'
                }`}
              >
                {reviewsScore.status === 'strong' ? 'Strong' :
                 reviewsScore.status === 'average' ? 'Average' :
                 reviewsScore.status === 'needs-work' ? 'Needs Work' :
                 'Critical'}
              </div>
              <p className="text-xs text-[#8899bb] leading-relaxed">
                Review velocity and rating consistency directly impact your map pack rankings.
              </p>
            </>
          )}
        </motion.div>

        {/* Local SEO */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0e1422] border border-[#182035] rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg bg-[#1a6cf6]/20 border border-[#1a6cf6]/30 flex items-center justify-center">
              <Eye className="w-4 h-4 text-[#1a6cf6]" />
            </div>
            <h3 className="font-semibold text-[#f0f4ff] text-sm">Local SEO</h3>
          </div>

          {seoScore && (
            <>
              <div
                className="text-4xl font-black mb-1"
                style={{ color: getScoreColor(seoScore.score) }}
              >
                {seoScore.score}
                <span className="text-base font-normal text-[#8899bb]">/100</span>
              </div>
              <div
                className={`text-xs font-semibold mb-3 ${
                  seoScore.status === 'strong' ? 'text-[#10b981]' :
                  seoScore.status === 'average' ? 'text-[#1a6cf6]' :
                  seoScore.status === 'needs-work' ? 'text-[#f59e0b]' :
                  'text-[#ef4444]'
                }`}
              >
                {seoScore.status === 'strong' ? 'Strong' :
                 seoScore.status === 'average' ? 'Average' :
                 seoScore.status === 'needs-work' ? 'Needs Work' :
                 'Critical'}
              </div>
              <p className="text-xs text-[#8899bb] leading-relaxed">
                {scorecard.businessInfo.currentMarketing.seo
                  ? 'SEO investment detected. Measuring impact and optimization level.'
                  : 'No active SEO detected. Missing out on organic lead flow.'}
              </p>
            </>
          )}
        </motion.div>
      </div>

      {/* Map Pack insight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-4 bg-[#0e1422] border border-[#182035] rounded-xl p-4"
      >
        <div className="flex items-start gap-3">
          <MessageSquare className="w-5 h-5 text-[#1a6cf6] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-[#f0f4ff] mb-1">What this means for you:</p>
            <p className="text-sm text-[#8899bb] leading-relaxed">
              In {scorecard.businessInfo.city}, the Google Maps 3-pack captures 33% of all clicks for
              local service searches. If you are not in it, you are losing roughly 1 in 3 potential
              customers before they ever see your name. Getting into the map pack for your top 3
              keywords could add 8–20 new leads per month at zero ad cost.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
