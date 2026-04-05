'use client'

import { motion } from 'framer-motion'
import { MapPin, TrendingUp, TrendingDown, Minus } from 'lucide-react'
import type { RankingRow } from '@/types'

interface RankingGridProps {
  rows: RankingRow[]
  primaryService: string
}

function RankingStatusPill({ status }: { status: RankingRow['rankingStatus'] }) {
  switch (status) {
    case 'ranking':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#10b981]/15 text-[#10b981] text-xs font-semibold border border-[#10b981]/30">
          <TrendingUp className="w-3 h-3" />
          Ranking
        </span>
      )
    case 'low-rank':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f59e0b]/15 text-[#f59e0b] text-xs font-semibold border border-[#f59e0b]/30">
          <Minus className="w-3 h-3" />
          Low Rank
        </span>
      )
    case 'not-ranking':
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ef4444]/15 text-[#ef4444] text-xs font-semibold border border-[#ef4444]/30">
          <TrendingDown className="w-3 h-3" />
          Not Ranking
        </span>
      )
  }
}

function OpportunityBadge({ level }: { level: RankingRow['opportunityLevel'] }) {
  switch (level) {
    case 'high':
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#1a6cf6]/15 text-[#1a6cf6] text-xs font-semibold border border-[#1a6cf6]/30">
          High
        </span>
      )
    case 'medium':
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#f59e0b]/15 text-[#f59e0b] text-xs font-semibold border border-[#f59e0b]/30">
          Med
        </span>
      )
    case 'low':
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#8899bb]/15 text-[#8899bb] text-xs font-semibold border border-[#8899bb]/30">
          Low
        </span>
      )
  }
}

export default function RankingGrid({ rows, primaryService }: RankingGridProps) {
  const notRankingCount = rows.filter((r) => r.rankingStatus === 'not-ranking').length
  const rankingCount = rows.filter((r) => r.rankingStatus === 'ranking').length

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#f0f4ff] mb-1">
          Local Keyword Visibility
        </h2>
        <p className="text-[#8899bb] text-sm">
          How you appear in Google for your top {primaryService.toLowerCase()} keywords
        </p>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-[#10b981]/10 border border-[#10b981]/20 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-[#10b981]">{rankingCount}</div>
          <div className="text-xs text-[#8899bb] mt-1">Currently Ranking</div>
        </div>
        <div className="bg-[#f59e0b]/10 border border-[#f59e0b]/20 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-[#f59e0b]">
            {rows.filter((r) => r.rankingStatus === 'low-rank').length}
          </div>
          <div className="text-xs text-[#8899bb] mt-1">Low Rankings</div>
        </div>
        <div className="bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-xl p-4 text-center">
          <div className="text-2xl font-black text-[#ef4444]">{notRankingCount}</div>
          <div className="text-xs text-[#8899bb] mt-1">Not Ranking</div>
        </div>
      </div>

      {/* Desktop Table */}
      <div className="hidden sm:block bg-[#0e1422] border border-[#182035] rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#182035]">
                <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                  Keyword
                </th>
                <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                  Organic Position
                </th>
                <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                  Map Pack
                </th>
                <th className="text-left text-xs font-semibold text-[#8899bb] uppercase tracking-wide px-4 py-3">
                  Opportunity
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, index) => (
                <motion.tr
                  key={row.keyword}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="border-b border-[#182035] last:border-0 hover:bg-[#080b12]/50 transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#8899bb]" />
                      <span className="text-sm text-[#f0f4ff] font-medium">{row.keyword}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <RankingStatusPill status={row.rankingStatus} />
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-sm font-semibold ${
                        row.rankingStatus === 'ranking'
                          ? 'text-[#10b981]'
                          : row.rankingStatus === 'low-rank'
                          ? 'text-[#f59e0b]'
                          : 'text-[#ef4444]'
                      }`}
                    >
                      {row.organicPosition}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-sm font-semibold ${
                        row.mapPack ? 'text-[#10b981]' : 'text-[#ef4444]'
                      }`}
                    >
                      {row.mapPack ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <OpportunityBadge level={row.opportunityLevel} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="sm:hidden space-y-3">
        {rows.map((row, index) => (
          <motion.div
            key={row.keyword}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-[#0e1422] border border-[#182035] rounded-xl p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8899bb]" />
                <span className="text-sm text-[#f0f4ff] font-medium">{row.keyword}</span>
              </div>
              <OpportunityBadge level={row.opportunityLevel} />
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div>
                <RankingStatusPill status={row.rankingStatus} />
              </div>
              <div>
                <span
                  className={`text-sm font-bold ${
                    row.rankingStatus === 'ranking'
                      ? 'text-[#10b981]'
                      : row.rankingStatus === 'low-rank'
                      ? 'text-[#f59e0b]'
                      : 'text-[#ef4444]'
                  }`}
                >
                  {row.organicPosition}
                </span>
                <div className="text-xs text-[#8899bb]">organic</div>
              </div>
              <div>
                <span className={`text-sm font-bold ${row.mapPack ? 'text-[#10b981]' : 'text-[#ef4444]'}`}>
                  {row.mapPack ? 'Yes' : 'No'}
                </span>
                <div className="text-xs text-[#8899bb]">map pack</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Insight box */}
      {notRankingCount > 0 && (
        <div className="mt-4 bg-[#ef4444]/10 border border-[#ef4444]/20 rounded-xl p-4">
          <p className="text-sm text-[#f0f4ff]">
            <span className="text-[#ef4444] font-bold">
              You are not ranking for {notRankingCount} of your top keywords.
            </span>{' '}
            Each missed keyword is leads going directly to your competitors. Local SEO can start
            moving the needle in 60–90 days.
          </p>
        </div>
      )}
    </div>
  )
}
