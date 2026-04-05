'use client'

import { motion } from 'framer-motion'
import { ArrowRight, AlertCircle, CheckCircle2, MinusCircle, XCircle } from 'lucide-react'
import { getScoreColor } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import type { CategoryScore } from '@/types'

interface CategoryScoresProps {
  categories: CategoryScore[]
}

function StatusBadge({ status }: { status: CategoryScore['status'] }) {
  switch (status) {
    case 'strong':
      return <Badge variant="success">Strong</Badge>
    case 'average':
      return <Badge variant="default">Average</Badge>
    case 'needs-work':
      return <Badge variant="warning">Needs Work</Badge>
    case 'critical':
      return <Badge variant="danger">Critical</Badge>
  }
}

function PriorityBadge({ priority }: { priority: CategoryScore['priority'] }) {
  switch (priority) {
    case 'high':
      return <Badge variant="danger">High Priority</Badge>
    case 'medium':
      return <Badge variant="warning">Medium Priority</Badge>
    case 'low':
      return <Badge variant="muted">Low Priority</Badge>
  }
}

function StatusIcon({ status }: { status: CategoryScore['status'] }) {
  switch (status) {
    case 'strong':
      return <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
    case 'average':
      return <MinusCircle className="w-4 h-4 text-[#1a6cf6]" />
    case 'needs-work':
      return <AlertCircle className="w-4 h-4 text-[#f59e0b]" />
    case 'critical':
      return <XCircle className="w-4 h-4 text-[#ef4444]" />
  }
}

function ScoreBar({ score, color }: { score: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-[#182035] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
      <span className="text-sm font-bold w-8 text-right" style={{ color }}>
        {score}
      </span>
    </div>
  )
}

export default function CategoryScores({ categories }: CategoryScoresProps) {
  // Sort: critical first, then needs-work, then average, then strong
  const sorted = [...categories].sort((a, b) => {
    const order = { critical: 0, 'needs-work': 1, average: 2, strong: 3 }
    return order[a.status] - order[b.status]
  })

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-[#f0f4ff] mb-1">
          Category Breakdown
        </h2>
        <p className="text-[#8899bb] text-sm">
          Detailed scores across all 8 digital presence categories
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {sorted.map((cat, index) => {
          const scoreColor = getScoreColor(cat.score)

          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className="bg-[#0e1422] border border-[#182035] rounded-xl p-5 hover:border-[#2a2a3e] transition-colors"
            >
              {/* Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  <StatusIcon status={cat.status} />
                  <h3 className="font-semibold text-[#f0f4ff] text-sm">{cat.category}</h3>
                </div>
                <StatusBadge status={cat.status} />
              </div>

              {/* Score Bar */}
              <div className="mb-4">
                <ScoreBar score={cat.score} color={scoreColor} />
              </div>

              {/* Explanation */}
              <p className="text-sm text-[#8899bb] mb-4 leading-relaxed">
                {cat.explanation}
              </p>

              {/* Why It Matters */}
              <div className="bg-[#080b12] rounded-lg p-3 mb-3">
                <p className="text-xs font-semibold text-[#1a6cf6] uppercase tracking-wide mb-1">
                  Why it matters
                </p>
                <p className="text-xs text-[#8899bb] leading-relaxed">
                  {cat.whyItMatters}
                </p>
              </div>

              {/* Next Step */}
              <div className="flex items-start gap-2">
                <ArrowRight className="w-3.5 h-3.5 text-[#1a6cf6] mt-0.5 flex-shrink-0" />
                <p className="text-xs text-[#f0f4ff] leading-relaxed">
                  <span className="text-[#1a6cf6] font-semibold">Next step: </span>
                  {cat.nextStep}
                </p>
              </div>

              {/* Priority */}
              <div className="mt-3 pt-3 border-t border-[#182035] flex justify-end">
                <PriorityBadge priority={cat.priority} />
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
