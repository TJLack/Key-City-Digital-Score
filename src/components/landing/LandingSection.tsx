'use client'

import { motion } from 'framer-motion'
import {
  CheckCircle2,
  TrendingUp,
  MapPin,
  Star,
  BarChart3,
  ArrowRight,
  Shield,
  Clock,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LandingSectionProps {
  onStart: () => void
}

const benefits = [
  {
    icon: BarChart3,
    text: 'Your overall digital presence score (0–100)',
    color: '#1a6cf6',
  },
  {
    icon: MapPin,
    text: 'How you rank locally vs. your top competitors',
    color: '#1450c8',
  },
  {
    icon: TrendingUp,
    text: 'Estimated monthly revenue you are currently missing',
    color: '#10b981',
  },
  {
    icon: Star,
    text: 'Your Google Maps & review presence breakdown',
    color: '#f59e0b',
  },
  {
    icon: CheckCircle2,
    text: 'A step-by-step growth plan ranked by impact',
    color: '#1a6cf6',
  },
]

const trustIndicators = [
  { icon: Clock, text: '3-minute assessment' },
  { icon: Shield, text: '100% free — no credit card' },
  { icon: Users, text: 'Built for home service pros' },
]

export default function LandingSection({ onStart }: LandingSectionProps) {
  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#182035] px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#1a6cf6] to-[#e8a020] flex items-center justify-center">
              <BarChart3 className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-[#f0f4ff] text-sm">Key City Digital</span>
          </div>
          <span className="text-xs text-[#8899bb] hidden sm:block">
            Home Service Growth Scorecard
          </span>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto w-full text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 bg-[#1a6cf6]/10 border border-[#1a6cf6]/30 rounded-full px-4 py-1.5 mb-8"
          >
            <div className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            <span className="text-xs font-semibold text-[#1a6cf6]">Free Growth Analysis</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#f0f4ff] leading-tight mb-6"
          >
            Home Service{' '}
            <span className="bg-gradient-to-r from-[#1a6cf6] to-[#e8a020] bg-clip-text text-transparent">
              Growth Scorecard
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg sm:text-xl text-[#8899bb] mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            Find out how strong your online presence really is — and exactly where you are
            losing leads to competitors every single day.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-12"
          >
            <Button
              onClick={onStart}
              size="xl"
              className="w-full sm:w-auto text-base font-bold shadow-glow-lg group"
            >
              Get My Free Growth Scorecard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 mb-16"
          >
            {trustIndicators.map((item) => (
              <div key={item.text} className="flex items-center gap-2">
                <item.icon className="w-4 h-4 text-[#8899bb]" />
                <span className="text-sm text-[#8899bb]">{item.text}</span>
              </div>
            ))}
          </motion.div>

          {/* What You Get */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-[#0e1422] border border-[#182035] rounded-2xl p-8 max-w-2xl mx-auto"
          >
            <h2 className="text-lg font-bold text-[#f0f4ff] mb-6">
              Your free scorecard includes:
            </h2>
            <ul className="space-y-4 text-left">
              {benefits.map((benefit, i) => (
                <motion.li
                  key={benefit.text}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ backgroundColor: `${benefit.color}20`, border: `1px solid ${benefit.color}40` }}
                  >
                    <benefit.icon className="w-4 h-4" style={{ color: benefit.color }} />
                  </div>
                  <span className="text-[#f0f4ff] text-sm sm:text-base leading-relaxed">
                    {benefit.text}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#182035]">
              <Button onClick={onStart} size="lg" className="w-full font-bold group">
                Start My Free Scorecard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <p className="text-xs text-[#8899bb] mt-3 text-center">
                Takes about 3 minutes. Your data is never sold or shared.
              </p>
            </div>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1.1 }}
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8"
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-[#f0f4ff]">500+</div>
              <div className="text-xs text-[#8899bb]">Scorecards Generated</div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-[#182035]" />
            <div className="text-center">
              <div className="text-2xl font-bold text-[#f0f4ff]">15+</div>
              <div className="text-xs text-[#8899bb]">Service Categories</div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-[#182035]" />
            <div className="text-center">
              <div className="text-2xl font-bold text-[#f0f4ff]">$0</div>
              <div className="text-xs text-[#8899bb]">Cost to You</div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#182035] px-6 py-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs text-[#8899bb]">
            &copy; {new Date().getFullYear()} Key City Digital. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
