'use client'

import { motion } from 'framer-motion'
import { PhoneCall, ArrowRight, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface BookingCTAProps {
  bookingUrl: string
  variant?: 'inline' | 'full' | 'sticky'
  businessName?: string
}

const trustPoints = [
  'No commitment required',
  'Free 30-minute call',
  'Real actionable advice — not a sales pitch',
]

export default function BookingCTA({ bookingUrl, variant = 'full', businessName }: BookingCTAProps) {
  if (variant === 'sticky') {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-[#080b12]/95 backdrop-blur-sm border-t border-[#182035] px-4 py-3">
        <Button asChild size="lg" className="w-full font-bold">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            <PhoneCall className="w-4 h-4 mr-2" />
            Book My Free Strategy Call
          </a>
        </Button>
      </div>
    )
  }

  if (variant === 'inline') {
    return (
      <div className="bg-gradient-to-r from-[#1a3a7a]/30 to-[#e8a020]/10 border border-[#1a6cf6]/20 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <div className="flex-1">
          <p className="text-[#f0f4ff] font-bold text-sm">Turn this scorecard into results.</p>
          <p className="text-[#8899bb] text-xs">Book a free strategy call — we&apos;ll walk through your scorecard together.</p>
        </div>
        <Button asChild size="sm" className="flex-shrink-0 font-bold">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            Book Free Call <ArrowRight className="w-4 h-4 ml-1" />
          </a>
        </Button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative overflow-hidden rounded-2xl border border-[#1a6cf6]/30 bg-gradient-to-br from-[#0d1b3e] to-[#080b12]"
    >
      {/* Background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1a6cf6]/5 via-transparent to-[#e8a020]/5 pointer-events-none" />

      <div className="relative p-8 sm:p-12 text-center">
        <div className="inline-flex items-center gap-2 bg-[#e8a020]/10 border border-[#e8a020]/30 rounded-full px-4 py-1.5 mb-6">
          <div className="w-2 h-2 rounded-full bg-[#e8a020] animate-pulse" />
          <span className="text-xs font-bold text-[#e8a020] uppercase tracking-widest">Next Step</span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold text-[#f0f4ff] mb-4 leading-tight">
          Turn This Scorecard Into{' '}
          <span className="text-[#e8a020]">Real Results</span>
        </h2>
        <p className="text-[#8899bb] text-lg mb-8 max-w-xl mx-auto leading-relaxed">
          {businessName
            ? `Book a free strategy call and we'll walk through ${businessName}'s scorecard, identify your biggest opportunity, and give you a concrete growth plan.`
            : "Book a free strategy call and we'll walk through your scorecard, identify your biggest opportunity, and give you a concrete growth plan."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 mb-8">
          {trustPoints.map((point) => (
            <div key={point} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10b981]" />
              <span className="text-sm text-[#8899bb]">{point}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild size="xl" className="font-bold shadow-glow-lg group">
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
              <PhoneCall className="w-5 h-5 mr-2" />
              Book My Free Strategy Call
              <ArrowRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </div>
        <p className="text-xs text-[#475569] mt-4">
          Key City Digital · Specialized in Home Service Growth
        </p>
      </div>
    </motion.div>
  )
}
