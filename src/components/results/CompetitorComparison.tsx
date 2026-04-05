'use client'

import { motion } from 'framer-motion'
import { Trophy, Star, Globe, MapPin, Megaphone } from 'lucide-react'
import { getScoreColor } from '@/lib/utils'
import type { CompetitorData } from '@/types'

interface CompetitorComparisonProps {
  competitors: CompetitorData[]
}

function ScoreBar({ score, isYou }: { score: number; isYou?: boolean }) {
  const color = isYou ? getScoreColor(score) : '#8899bb'
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-2 bg-[#182035] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <span
        className="text-xs font-bold w-6 text-right"
        style={{ color: isYou ? color : '#8899bb' }}
      >
        {score}
      </span>
    </div>
  )
}

export default function CompetitorComparison({ competitors }: CompetitorComparisonProps) {
  // Sort by overall score descending
  const sorted = [...competitors].sort((a, b) => b.overallScore - a.overallScore)
  const you = competitors.find((c) => c.isYou)
  const yourRank = sorted.findIndex((c) => c.isYou) + 1

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#f0f4ff] mb-1">
          Competitor Comparison
        </h2>
        <p className="text-[#8899bb] text-sm">
          How you stack up against the top businesses in your market
        </p>
      </div>

      {/* Rank summary */}
      {you && (
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-4 mb-5">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-lg font-black ${
                yourRank === 1
                  ? 'bg-[#f59e0b]/20 text-[#f59e0b]'
                  : yourRank === 2
                  ? 'bg-[#8899bb]/20 text-[#8899bb]'
                  : 'bg-[#ef4444]/20 text-[#ef4444]'
              }`}
            >
              #{yourRank}
            </div>
            <div>
              <p className="font-semibold text-[#f0f4ff] text-sm">
                You rank #{yourRank} out of {competitors.length} businesses analyzed
              </p>
              <p className="text-xs text-[#8899bb]">
                {yourRank === 1
                  ? 'You are the market leader — maintain your edge!'
                  : yourRank === 2
                  ? 'Close to the top — a few targeted improvements can push you to #1'
                  : `${yourRank - 1} competitor${yourRank - 1 > 1 ? 's are' : ' is'} outranking you`}
              </p>
            </div>
            {yourRank === 1 && <Trophy className="w-5 h-5 text-[#f59e0b] ml-auto" />}
          </div>
        </div>
      )}

      {/* Desktop comparison table */}
      <div className="hidden md:block bg-[#0e1422] border border-[#182035] rounded-xl overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#182035]">
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-5 py-3">
                Business
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                Overall
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                Website
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                SEO
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                Reviews
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                Map Pack
              </th>
              <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                Ads
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((comp, index) => (
              <tr
                key={comp.name}
                className={`border-b border-[#182035] last:border-0 ${
                  comp.isYou ? 'bg-[#1a6cf6]/5' : ''
                }`}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        index === 0
                          ? 'bg-[#f59e0b]/20 text-[#f59e0b]'
                          : 'bg-[#182035] text-[#8899bb]'
                      }`}
                    >
                      {index + 1}
                    </div>
                    <div>
                      <span
                        className={`text-sm font-semibold ${
                          comp.isYou ? 'text-[#1a6cf6]' : 'text-[#f0f4ff]'
                        }`}
                      >
                        {comp.name}
                      </span>
                      {comp.isYou && (
                        <span className="ml-2 text-xs bg-[#1a6cf6]/20 text-[#1a6cf6] px-1.5 py-0.5 rounded">
                          You
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4 w-32">
                  <ScoreBar score={comp.overallScore} isYou={comp.isYou} />
                </td>
                <td className="px-4 py-4 w-28">
                  <ScoreBar score={comp.websiteScore} isYou={comp.isYou} />
                </td>
                <td className="px-4 py-4 w-28">
                  <ScoreBar score={comp.seoScore} isYou={comp.isYou} />
                </td>
                <td className="px-4 py-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-[#f59e0b]" />
                    <span className="text-sm text-[#f0f4ff]">{comp.avgRating}</span>
                    <span className="text-xs text-[#8899bb]">({comp.reviewCount})</span>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`text-sm font-semibold ${
                      comp.mapPackPresence ? 'text-[#10b981]' : 'text-[#ef4444]'
                    }`}
                  >
                    {comp.mapPackPresence ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`text-sm font-semibold ${
                      comp.adPresence ? 'text-[#10b981]' : 'text-[#8899bb]'
                    }`}
                  >
                    {comp.adPresence ? 'Running' : 'None'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile cards */}
      <div className="md:hidden space-y-4">
        {sorted.map((comp, index) => (
          <motion.div
            key={comp.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.07 }}
            className={`bg-[#0e1422] border rounded-xl p-4 ${
              comp.isYou ? 'border-[#1a6cf6]/40' : 'border-[#182035]'
            }`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    index === 0
                      ? 'bg-[#f59e0b]/20 text-[#f59e0b]'
                      : 'bg-[#182035] text-[#8899bb]'
                  }`}
                >
                  {index + 1}
                </div>
                <span
                  className={`font-semibold text-sm ${
                    comp.isYou ? 'text-[#1a6cf6]' : 'text-[#f0f4ff]'
                  }`}
                >
                  {comp.name}
                  {comp.isYou && (
                    <span className="ml-2 text-xs bg-[#1a6cf6]/20 text-[#1a6cf6] px-1.5 py-0.5 rounded">
                      You
                    </span>
                  )}
                </span>
              </div>
              <span
                className="text-xl font-black"
                style={{ color: getScoreColor(comp.overallScore) }}
              >
                {comp.overallScore}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-[#8899bb]" />
                <span className="text-[#8899bb]">Website:</span>
                <span className="font-semibold text-[#f0f4ff]">{comp.websiteScore}</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-3.5 h-3.5 text-[#f59e0b]" />
                <span className="text-[#8899bb]">{comp.avgRating}</span>
                <span className="text-xs text-[#8899bb]">({comp.reviewCount})</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8899bb]" />
                <span className="text-[#8899bb]">Map Pack:</span>
                <span
                  className={`font-semibold ${comp.mapPackPresence ? 'text-[#10b981]' : 'text-[#ef4444]'}`}
                >
                  {comp.mapPackPresence ? 'Yes' : 'No'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Megaphone className="w-3.5 h-3.5 text-[#8899bb]" />
                <span className="text-[#8899bb]">Ads:</span>
                <span
                  className={`font-semibold ${comp.adPresence ? 'text-[#10b981]' : 'text-[#8899bb]'}`}
                >
                  {comp.adPresence ? 'Running' : 'None'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
