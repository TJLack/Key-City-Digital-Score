'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock, Zap } from 'lucide-react'
import type { GrowthPlanItem } from '@/types'

interface GrowthPlanProps {
  growthPlan: GrowthPlanItem[]
}

const impactColors = {
  high: { bg: '#ef4444', text: 'text-[#ef4444]', border: 'border-[#ef4444]/30', badgeBg: 'bg-[#ef4444]/10' },
  medium: { bg: '#f59e0b', text: 'text-[#f59e0b]', border: 'border-[#f59e0b]/30', badgeBg: 'bg-[#f59e0b]/10' },
  low: { bg: '#1a6cf6', text: 'text-[#1a6cf6]', border: 'border-[#1a6cf6]/30', badgeBg: 'bg-[#1a6cf6]/10' },
}

const priorityLabels: Record<number, string> = {
  1: 'Fix First',
  2: 'Short-Term',
  3: 'Long-Term',
}

export default function GrowthPlan({ growthPlan }: GrowthPlanProps) {
  return (
    <div className="bg-[#0e1422] border border-[#182035] rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#1a6cf6]/10 border border-[#1a6cf6]/30 flex items-center justify-center">
          <ArrowRight className="w-5 h-5 text-[#1a6cf6]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#f0f4ff]">Your Prioritized Growth Plan</h2>
          <p className="text-sm text-[#8899bb]">Ordered by impact and urgency for your business</p>
        </div>
      </div>

      <div className="space-y-4">
        {growthPlan.map((item, index) => {
          const colors = impactColors[item.impact]
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-[#080b12] border ${colors.border} rounded-xl p-5`}
            >
              <div className="flex items-start gap-4">
                {/* Priority number */}
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-lg"
                  style={{ backgroundColor: `${colors.bg}15`, border: `1px solid ${colors.bg}40`, color: colors.bg }}
                >
                  {item.priority}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-bold text-[#f0f4ff]">{item.title}</h3>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${colors.border} ${colors.badgeBg} ${colors.text}`}>
                      {priorityLabels[item.priority] || `Priority ${item.priority}`}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#8899bb] bg-[#182035] px-2 py-0.5 rounded-full">
                      <Clock className="w-3 h-3" />
                      {item.timeframe}
                    </span>
                    {item.impact === 'high' && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/30 px-2 py-0.5 rounded-full">
                        <Zap className="w-3 h-3" />
                        High Impact
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#8899bb] mb-3 leading-relaxed">{item.description}</p>
                  <ul className="space-y-1.5">
                    {item.items.map((action, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-[#cbd5e1]">
                        <span className={`mt-1 w-1.5 h-1.5 rounded-full flex-shrink-0 ${colors.text.replace('text-', 'bg-')}`} style={{ backgroundColor: colors.bg }} />
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
