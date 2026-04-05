'use client'

import { motion } from 'framer-motion'
import { Lock, ArrowRight, BarChart3, TrendingUp, MapPin, Eye } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getScoreColor } from '@/lib/utils'
import type { ScorecardData } from '@/types'

interface GatedPreviewProps {
  scorecard: ScorecardData
  onUnlock: () => void
}

export default function GatedPreview({ scorecard, onUnlock }: GatedPreviewProps) {
  const { overallScore, grade, topGaps, fastestWin } = scorecard
  const scoreColor = getScoreColor(overallScore)
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (overallScore / 100) * circumference

  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#182035] px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1a6cf6] to-[#e8a020] flex items-center justify-center">
            <BarChart3 className="w-3.5 h-3.5 text-white" />
          </div>
          <span className="font-bold text-[#f0f4ff] text-sm">Home Service Growth Scorecard</span>
        </div>
      </header>

      <main className="flex-1 px-6 py-12">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Score preview */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0e1422] border border-[#182035] rounded-2xl p-8 text-center"
          >
            <div className="text-sm font-semibold text-[#8899bb] mb-4 uppercase tracking-widest">
              Your Growth Score Is Ready
            </div>
            <div className="flex justify-center mb-4">
              <div className="relative">
                <svg width="140" height="140" className="-rotate-90">
                  <circle cx="70" cy="70" r={radius} fill="none" stroke="#182035" strokeWidth="10" />
                  <motion.circle
                    cx="70" cy="70" r={radius} fill="none"
                    stroke={scoreColor} strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                    style={{ filter: `drop-shadow(0 0 8px ${scoreColor}60)` }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-extrabold" style={{ color: scoreColor }}>{overallScore}</span>
                  <span className="text-xs text-[#8899bb]">out of 100</span>
                </div>
              </div>
            </div>
            <div className="text-5xl font-black mb-2" style={{ color: scoreColor }}>{grade}</div>
            <p className="text-[#8899bb] text-sm max-w-md mx-auto">
              {scorecard.businessInfo.businessName} · {scorecard.businessInfo.primaryService} · {scorecard.businessInfo.city}, {scorecard.businessInfo.state}
            </p>
          </motion.div>

          {/* Fastest win teaser — visible */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#0e1422] border border-[#10b981]/30 rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-[#10b981]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#10b981]">Fastest Win Identified</span>
            </div>
            <p className="text-[#f0f4ff] text-sm leading-relaxed">{fastestWin}</p>
          </motion.div>

          {/* Teaser — visible gaps */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#0e1422] border border-[#182035] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-[#e8a020]" />
              <span className="font-bold text-[#f0f4ff] text-sm">Top Gaps Detected</span>
            </div>
            <ul className="space-y-2">
              {topGaps.slice(0, 2).map((gap, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#8899bb]">
                  <span className="text-[#ef4444] mt-0.5">•</span>{gap}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Locked sections */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="relative overflow-hidden rounded-2xl border border-[#182035]"
          >
            {/* Blurred content behind */}
            <div className="filter blur-sm pointer-events-none select-none p-6 space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4 text-[#8899bb]" />
                <span className="font-bold text-[#f0f4ff] text-sm">Keyword Ranking Grid</span>
              </div>
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-3 bg-[#080b12] rounded-lg p-3">
                  <div className="h-4 bg-[#182035] rounded w-32" />
                  <div className="h-4 bg-[#182035] rounded w-16" />
                  <div className="h-4 bg-[#ef4444]/20 rounded w-20" />
                </div>
              ))}
            </div>
            {/* Lock overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/80 to-transparent flex flex-col items-center justify-end pb-8 px-6">
              <Lock className="w-5 h-5 text-[#8899bb] mb-2" />
              <p className="text-sm text-[#8899bb] text-center mb-2">
                Your full ranking grid, competitor breakdown, and revenue estimate are ready.
              </p>
            </div>
          </motion.div>

          {/* Locked competitor section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="relative overflow-hidden rounded-2xl border border-[#182035] h-32"
          >
            <div className="filter blur-sm pointer-events-none select-none p-6 h-full flex items-center gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex-1 bg-[#0e1422] rounded-xl p-4 h-full flex flex-col gap-2">
                  <div className="h-3 bg-[#182035] rounded w-24" />
                  <div className="h-6 bg-[#182035] rounded w-12" />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b12] via-[#080b12]/70 to-transparent flex items-center justify-center">
              <div className="flex items-center gap-2 text-xs text-[#8899bb]">
                <Lock className="w-3.5 h-3.5" />
                Competitor comparison locked
              </div>
            </div>
          </motion.div>

          {/* Unlock CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-[#0d1b3e] to-[#0e1422] border border-[#1a6cf6]/30 rounded-2xl p-8 text-center"
          >
            <div className="inline-flex items-center gap-2 bg-[#e8a020]/10 border border-[#e8a020]/30 rounded-full px-4 py-1.5 mb-5">
              <Eye className="w-3.5 h-3.5 text-[#e8a020]" />
              <span className="text-xs font-bold text-[#e8a020] uppercase tracking-widest">Your Report Is Ready</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#f0f4ff] mb-3">
              Unlock Your Full Scorecard
            </h2>
            <p className="text-[#8899bb] text-sm mb-6 max-w-md mx-auto leading-relaxed">
              See your complete ranking grid, competitor comparison, missed revenue estimate, and a step-by-step growth plan built for your business.
            </p>
            <Button onClick={onUnlock} size="xl" className="w-full sm:w-auto font-bold shadow-glow-lg group">
              Reveal My Full Report
              <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-xs text-[#475569] mt-3">Free. No credit card. Your data is never sold.</p>
          </motion.div>
        </div>
      </main>
    </div>
  )
}
