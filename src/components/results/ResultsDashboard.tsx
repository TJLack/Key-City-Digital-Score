'use client'

import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import OverallScore from './OverallScore'
import FastestWin from './FastestWin'
import CategoryScores from './CategoryScores'
import RankingGrid from './RankingGrid'
import LocalVisibility from './LocalVisibility'
import CompetitorComparison from './CompetitorComparison'
import MissedRevenue from './MissedRevenue'
import KeyCityImpact from './KeyCityImpact'
import GrowthPlan from './GrowthPlan'
import RecommendedPath from './RecommendedPath'
import BookingCTA from './BookingCTA'
import type { ScorecardData } from '@/types'

interface ResultsDashboardProps {
  scorecard: ScorecardData
}

const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || '#book-call'

function Section({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  )
}

export default function ResultsDashboard({ scorecard }: ResultsDashboardProps) {
  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#182035] px-6 py-4 sticky top-0 z-40 bg-[#080b12]/95 backdrop-blur-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1a6cf6] to-[#e8a020] flex items-center justify-center">
              <BarChart3 className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold text-[#f0f4ff] text-sm">Home Service Growth Scorecard</span>
          </div>
          <span className="text-xs text-[#8899bb] hidden sm:block">
            {scorecard.businessInfo.businessName} · {scorecard.businessInfo.city}, {scorecard.businessInfo.state}
          </span>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 py-10">
        <div className="max-w-4xl mx-auto space-y-6">

          {/* Section label */}
          <div className="text-xs font-bold uppercase tracking-widest text-[#8899bb]">
            Growth Scorecard — {scorecard.businessInfo.primaryService}
          </div>

          {/* Overall Score */}
          <Section delay={0.05}>
            <OverallScore scorecard={scorecard} />
          </Section>

          {/* Fastest Win — high priority, near top */}
          <Section delay={0.1}>
            <FastestWin fastestWin={scorecard.fastestWin} />
          </Section>

          {/* Inline CTA after score */}
          <Section delay={0.12}>
            <BookingCTA bookingUrl={BOOKING_URL} variant="inline" businessName={scorecard.businessInfo.businessName} />
          </Section>

          {/* Category Scores */}
          <Section delay={0.15}>
            <div>
              <h2 className="text-lg font-bold text-[#f0f4ff] mb-4">Category Breakdown</h2>
              <CategoryScores categories={scorecard.categoryScores} />
            </div>
          </Section>

          {/* Ranking Grid */}
          <Section delay={0.2}>
            <RankingGrid rows={scorecard.rankingGrid} primaryService={scorecard.businessInfo.primaryService} />
          </Section>

          {/* Local Visibility */}
          <Section delay={0.25}>
            <LocalVisibility scorecard={scorecard} />
          </Section>

          {/* Competitor Comparison */}
          <Section delay={0.3}>
            <CompetitorComparison competitors={scorecard.competitors} />
          </Section>

          {/* Missed Revenue */}
          <Section delay={0.35}>
            <MissedRevenue data={scorecard.missedRevenue} bookingUrl={BOOKING_URL} />
          </Section>

          {/* Key City Digital Impact — "what working with us looks like" */}
          <Section delay={0.4}>
            <KeyCityImpact
              scorecard={scorecard}
              projectedGrowth={scorecard.projectedGrowth}
              bookingUrl={BOOKING_URL}
            />
          </Section>

          {/* Growth Plan */}
          <Section delay={0.45}>
            <GrowthPlan growthPlan={scorecard.growthPlan} />
          </Section>

          {/* Recommended Path */}
          <Section delay={0.5}>
            <RecommendedPath scorecard={scorecard} bookingUrl={BOOKING_URL} />
          </Section>

          {/* Final CTA */}
          <Section delay={0.55}>
            <BookingCTA bookingUrl={BOOKING_URL} variant="full" businessName={scorecard.businessInfo.businessName} />
          </Section>

        </div>
      </main>

      {/* Sticky mobile CTA */}
      <BookingCTA bookingUrl={BOOKING_URL} variant="sticky" />

      {/* Footer */}
      <footer className="border-t border-[#182035] px-6 py-4 mb-16 sm:mb-0">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-[#8899bb]">
            &copy; {new Date().getFullYear()} Key City Digital. All rights reserved. · Report generated for {scorecard.businessInfo.businessName}
          </p>
        </div>
      </footer>
    </div>
  )
}
