'use client'

import { motion } from 'framer-motion'
import { TrendingUp, CheckCircle2, ArrowRight, Star, PhoneCall } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import type { ProjectedGrowth, ScorecardData } from '@/types'

interface KeyCityImpactProps {
  scorecard: ScorecardData
  projectedGrowth: ProjectedGrowth
  bookingUrl: string
}

const testimonials = [
  {
    quote: "We went from getting 4-5 calls a week to 20+ after Key City Digital fixed our local SEO and Google profile. Best decision we made.",
    author: "Mike T.",
    business: "HVAC Company, Texas",
    stars: 5,
  },
  {
    quote: "I couldn't figure out why my competitors were always showing up above me. They fixed it in 60 days and now I'm in the top 3 map pack.",
    author: "Sarah L.",
    business: "Plumbing Company",
    stars: 5,
  },
]

export default function KeyCityImpact({ scorecard, projectedGrowth, bookingUrl }: KeyCityImpactProps) {
  const { businessInfo, missedRevenue } = scorecard
  const currentMonthlyRevenue = (parseInt(businessInfo.monthlyLeads || '15') * 0.35) * (parseInt(businessInfo.averageJobValue || '800'))
  const projectedMonthlyRevenue = currentMonthlyRevenue + projectedGrowth.projectedRevenueMin

  return (
    <div className="bg-[#0e1422] border border-[#1a6cf6]/30 rounded-2xl overflow-hidden">
      {/* Header bar */}
      <div className="bg-gradient-to-r from-[#1a6cf6] to-[#1450c8] px-6 sm:px-8 py-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white">What This Could Look Like With Key City Digital</h2>
            <p className="text-indigo-200 text-sm">Based on your scorecard and market — real projections, not promises</p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">

        {/* Before / After Revenue */}
        <div>
          <h3 className="text-base font-bold text-[#f0f4ff] mb-4">Revenue Impact Projection</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Current State */}
            <div className="bg-[#080b12] border border-[#182035] rounded-xl p-5">
              <div className="text-xs text-[#8899bb] uppercase tracking-wide font-medium mb-2">Current State</div>
              <div className="text-2xl font-extrabold text-[#8899bb] mb-1">
                {formatCurrency(currentMonthlyRevenue)}<span className="text-sm font-normal">/mo</span>
              </div>
              <div className="text-xs text-[#8899bb]">
                ~{businessInfo.monthlyLeads || 15} leads &rarr; {Math.round(parseInt(businessInfo.monthlyLeads || '15') * 0.35)} booked jobs
              </div>
            </div>
            {/* After KCD */}
            <div className="relative bg-gradient-to-br from-[#1a6cf6]/10 to-[#1450c8]/10 border border-[#1a6cf6]/30 rounded-xl p-5">
              <div className="absolute top-2 right-2">
                <span className="text-[10px] bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30 rounded-full px-2 py-0.5 font-bold uppercase tracking-wide">
                  Projected
                </span>
              </div>
              <div className="text-xs text-[#1a6cf6] uppercase tracking-wide font-medium mb-2">With Key City Digital</div>
              <div className="text-2xl font-extrabold text-[#f0f4ff] mb-1">
                {formatCurrency(projectedMonthlyRevenue)}+<span className="text-sm font-normal">/mo</span>
              </div>
              <div className="text-xs text-[#8899bb]">
                +{projectedGrowth.projectedNewLeadsPerMonth} additional leads in {projectedGrowth.timeframe}
              </div>
            </div>
          </div>
          <p className="text-xs text-[#475569] mt-3 leading-relaxed">
            * {projectedGrowth.note}
          </p>
        </div>

        {/* What we'd fix */}
        <div>
          <h3 className="text-base font-bold text-[#f0f4ff] mb-4">What We&apos;d Fix For {businessInfo.businessName}</h3>
          <ul className="space-y-3">
            {projectedGrowth.issuesFixed.map((issue, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-3"
              >
                <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#1a6cf6]/20 border border-[#1a6cf6]/40 flex items-center justify-center mt-0.5">
                  <CheckCircle2 className="w-3 h-3 text-[#1a6cf6]" />
                </div>
                <span className="text-sm text-[#cbd5e1]">{issue}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Testimonials */}
        <div>
          <h3 className="text-base font-bold text-[#f0f4ff] mb-4">Businesses Like Yours That Made The Move</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-[#080b12] border border-[#182035] rounded-xl p-5">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-[#f59e0b] text-[#f59e0b]" />
                  ))}
                </div>
                <p className="text-sm text-[#cbd5e1] leading-relaxed mb-3 italic">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <div className="text-sm font-semibold text-[#f0f4ff]">{t.author}</div>
                  <div className="text-xs text-[#8899bb]">{t.business}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Panel */}
        <div className="bg-gradient-to-r from-[#1a6cf6]/15 to-[#1450c8]/15 border border-[#1a6cf6]/30 rounded-2xl p-6 text-center">
          <div className="text-2xl font-extrabold text-[#f0f4ff] mb-2">
            Ready to add {formatCurrency(projectedGrowth.projectedRevenueMin)}–{formatCurrency(projectedGrowth.projectedRevenueMax)}/mo to your business?
          </div>
          <p className="text-[#8899bb] text-sm mb-6 max-w-lg mx-auto leading-relaxed">
            Book a free 30-minute strategy call. We&apos;ll walk through your scorecard together, identify your biggest opportunity, and give you a concrete plan — no commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="xl" className="font-bold shadow-glow-lg group">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
                <PhoneCall className="w-5 h-5 mr-2" />
                Book My Free Strategy Call
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
          </div>
          <p className="text-xs text-[#475569] mt-4">
            No commitment. No sales pressure. Just a real conversation about your growth.
          </p>
        </div>
      </div>
    </div>
  )
}
