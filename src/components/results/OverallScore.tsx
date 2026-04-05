'use client'

import { motion } from 'framer-motion'
import { TrendingUp, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { getScoreColor, getGradeColor } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { ScorecardData } from '@/types'

interface OverallScoreProps {
  scorecard: ScorecardData
}

export default function OverallScore({ scorecard }: OverallScoreProps) {
  const { overallScore, grade, label, summary, topGaps, topStrengths } = scorecard
  const scoreColor = getScoreColor(overallScore)
  const gradeColor = getGradeColor(grade)

  // SVG circle parameters
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (overallScore / 100) * circumference

  const GradeIcon = overallScore >= 75 ? CheckCircle2 : overallScore >= 45 ? AlertTriangle : XCircle

  return (
    <div className="bg-[#0e1422] border border-[#182035] rounded-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row items-center gap-8">
        {/* Score Circle */}
        <div className="relative flex-shrink-0">
          <svg width="140" height="140" className="-rotate-90">
            {/* Background circle */}
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#182035"
              strokeWidth="10"
            />
            {/* Score circle */}
            <motion.circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={scoreColor}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
              style={{ filter: `drop-shadow(0 0 8px ${scoreColor}60)` }}
            />
          </svg>
          {/* Score number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-4xl font-extrabold"
              style={{ color: scoreColor }}
            >
              {overallScore}
            </motion.span>
            <span className="text-xs text-[#8899bb] font-medium">out of 100</span>
          </div>
        </div>

        {/* Score Details */}
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3 mb-3">
            <div
              className="text-5xl font-black"
              style={{ color: gradeColor }}
            >
              {grade}
            </div>
            <div>
              <div className="text-xl font-bold text-[#f0f4ff]">{label}</div>
              <div className="text-sm text-[#8899bb]">
                {scorecard.businessInfo.primaryService} · {scorecard.businessInfo.city}, {scorecard.businessInfo.state}
              </div>
            </div>
          </div>

          <p className="text-[#8899bb] text-sm sm:text-base leading-relaxed mb-4">
            {summary}
          </p>

          <div className="inline-flex items-center gap-2 bg-[#1a6cf6]/10 border border-[#1a6cf6]/30 rounded-lg px-3 py-2">
            <TrendingUp className="w-4 h-4 text-[#1a6cf6]" />
            <span className="text-sm text-[#1a6cf6] font-medium">
              Recommended path:{' '}
              <span className="capitalize font-bold">
                {scorecard.recommendedPath === 'basics' ? 'Build the Basics'
                  : scorecard.recommendedPath === 'growth' ? 'Growth Mode'
                  : 'Market Domination'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Strengths & Gaps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-8 border-t border-[#182035]">
        {/* Strengths */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
            <h4 className="font-semibold text-[#f0f4ff] text-sm">Top Strengths</h4>
          </div>
          {topStrengths.length > 0 ? (
            <ul className="space-y-2">
              {topStrengths.map((s, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#8899bb]">
                  <span className="text-[#10b981] mt-0.5">•</span>
                  {s}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#8899bb]">No strong areas identified yet.</p>
          )}
        </div>

        {/* Gaps */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-[#f59e0b]" />
            <h4 className="font-semibold text-[#f0f4ff] text-sm">Critical Gaps</h4>
          </div>
          {topGaps.length > 0 ? (
            <ul className="space-y-2">
              {topGaps.map((g, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#8899bb]">
                  <span className="text-[#ef4444] mt-0.5">•</span>
                  {g}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#8899bb]">Strong across all areas!</p>
          )}
        </div>
      </div>
    </div>
  )
}
