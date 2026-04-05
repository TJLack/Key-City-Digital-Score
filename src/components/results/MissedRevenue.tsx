'use client'

import { motion } from 'framer-motion'
import { TrendingDown, AlertCircle, PhoneCall } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { MissedRevenueData } from '@/types'

interface MissedRevenueProps {
  data: MissedRevenueData
  bookingUrl: string
}

export default function MissedRevenue({ data, bookingUrl }: MissedRevenueProps) {
  const { missedLeadsPerMonth, missedBookedJobs, missedRevenueMin, missedRevenueMax, explanation } = data

  return (
    <div className="bg-[#0e1422] border border-[#182035] rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-[#ef4444]/10 border border-[#ef4444]/30 flex items-center justify-center">
          <TrendingDown className="w-5 h-5 text-[#ef4444]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#f0f4ff]">Missed Opportunity Estimate</h2>
          <p className="text-sm text-[#8899bb]">Based on your current visibility gaps</p>
        </div>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#080b12] border border-[#ef4444]/20 rounded-xl p-5 text-center"
        >
          <div className="text-3xl font-extrabold text-[#ef4444] mb-1">{missedLeadsPerMonth}</div>
          <div className="text-xs text-[#8899bb] uppercase tracking-wide font-medium">Missed Leads / Mo</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-[#080b12] border border-[#f59e0b]/20 rounded-xl p-5 text-center"
        >
          <div className="text-3xl font-extrabold text-[#f59e0b] mb-1">{missedBookedJobs}</div>
          <div className="text-xs text-[#8899bb] uppercase tracking-wide font-medium">Missed Jobs / Mo</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-[#080b12] border border-[#ef4444]/20 rounded-xl p-5 text-center"
        >
          <div className="text-2xl font-extrabold text-[#ef4444] mb-1">
            {formatCurrency(missedRevenueMin)}–{formatCurrency(missedRevenueMax)}
          </div>
          <div className="text-xs text-[#8899bb] uppercase tracking-wide font-medium">Missed Revenue / Mo</div>
        </motion.div>
      </div>

      {/* Explanation */}
      <div className="flex items-start gap-3 bg-[#080b12] border border-[#182035] rounded-xl p-4 mb-6">
        <AlertCircle className="w-4 h-4 text-[#8899bb] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-[#8899bb] leading-relaxed">{explanation}</p>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-[#1a6cf6]/10 to-[#1450c8]/10 border border-[#1a6cf6]/20 rounded-xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-[#f0f4ff] font-semibold text-sm">Stop leaving money on the table.</p>
          <p className="text-[#8899bb] text-sm">Book a free strategy call and we&apos;ll show you exactly how to close these gaps.</p>
        </div>
        <Button
          asChild
          size="sm"
          className="flex-shrink-0 font-bold"
        >
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            <PhoneCall className="w-4 h-4 mr-2" />
            Book My Free Call
          </a>
        </Button>
      </div>
    </div>
  )
}
