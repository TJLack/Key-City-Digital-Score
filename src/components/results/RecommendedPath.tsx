'use client'

import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, PhoneCall, Wrench, TrendingUp, Flame } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { ScorecardData } from '@/types'

interface RecommendedPathProps {
  scorecard: ScorecardData
  bookingUrl: string
}

const paths = {
  basics: {
    icon: Wrench,
    label: 'Visibility System',
    tagline: 'Fix the foundation first',
    color: '#f59e0b',
    borderColor: 'border-[#f59e0b]/30',
    bgColor: 'bg-[#f59e0b]/10',
    description: 'Your online presence has foundational gaps that are actively costing you leads. Before investing in ads or advanced strategies, we need to get the fundamentals right so every dollar you spend works harder.',
    includes: [
      'Google Business Profile setup and full optimization',
      'Website conversion audit and quick fixes',
      'Local citation cleanup and consistency',
      'Review generation system',
      'Keyword targeting for your primary service + city',
    ],
    bestFor: 'Businesses with little to no online presence, or a presence that isn\'t generating calls.',
    cta: 'Start Building My Foundation',
  },
  growth: {
    icon: TrendingUp,
    label: 'Growth System',
    tagline: 'Turn visibility into consistent leads',
    color: '#1a6cf6',
    borderColor: 'border-[#1a6cf6]/30',
    bgColor: 'bg-[#1a6cf6]/10',
    description: 'You have the basics but you\'re not fully capitalizing on them. The Growth System closes the gap between showing up and winning jobs — turning your online presence into a predictable lead machine.',
    includes: [
      'Advanced local SEO with city + service page strategy',
      'Google Maps domination for your top keywords',
      'Paid ads setup (Google LSA or Search)',
      'Conversion rate optimization',
      'Monthly review generation cadence',
      'Competitor gap analysis',
    ],
    bestFor: 'Businesses already getting some leads online who want to double or triple their volume.',
    cta: 'Activate My Growth System',
  },
  domination: {
    icon: Flame,
    label: 'Domination System',
    tagline: 'Own your market',
    color: '#10b981',
    borderColor: 'border-[#10b981]/30',
    bgColor: 'bg-[#10b981]/10',
    description: 'You\'re performing well but there\'s still market share on the table. The Domination System locks down your primary market and expands your footprint across multiple cities and service lines.',
    includes: [
      'Multi-city local SEO expansion',
      'Full Google + Meta paid ads management',
      'Content authority strategy',
      'Reputation dominance system',
      'Advanced conversion tracking and reporting',
      'Competitor displacement strategy',
    ],
    bestFor: 'Established businesses who want to lock down their market before competitors do.',
    cta: 'Dominate My Market',
  },
}

export default function RecommendedPath({ scorecard, bookingUrl }: RecommendedPathProps) {
  const recommended = paths[scorecard.recommendedPath]
  const Icon = recommended.icon

  return (
    <div className="bg-[#0e1422] border border-[#182035] rounded-2xl p-6 sm:p-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-[#1a6cf6]/10 border border-[#1a6cf6]/30 flex items-center justify-center">
          <ArrowRight className="w-5 h-5 text-[#1a6cf6]" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#f0f4ff]">Recommended Next Step</h2>
          <p className="text-sm text-[#8899bb]">Based on your score and business profile</p>
        </div>
      </div>

      {/* 3 paths — recommended highlighted */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {(Object.entries(paths) as [keyof typeof paths, typeof paths[keyof typeof paths]][]).map(([key, path]) => {
          const PathIcon = path.icon
          const isRecommended = key === scorecard.recommendedPath
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: key === 'basics' ? 0.1 : key === 'growth' ? 0.2 : 0.3 }}
              className={`relative rounded-xl border p-5 transition-all ${
                isRecommended
                  ? `${path.borderColor} ${path.bgColor}`
                  : 'border-[#182035] bg-[#080b12] opacity-60'
              }`}
            >
              {isRecommended && (
                <div
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: path.color }}
                >
                  Recommended
                </div>
              )}
              <div className="flex items-center gap-2 mb-3">
                <PathIcon className="w-5 h-5" style={{ color: path.color }} />
                <span className="font-bold text-[#f0f4ff] text-sm">{path.label}</span>
              </div>
              <p className="text-xs text-[#8899bb]">{path.tagline}</p>
            </motion.div>
          )
        })}
      </div>

      {/* Expanded recommended path detail */}
      <div className={`border ${recommended.borderColor} rounded-2xl p-6`}>
        <div className="flex items-start gap-4 mb-5">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${recommended.color}15`, border: `1px solid ${recommended.color}40` }}
          >
            <Icon className="w-6 h-6" style={{ color: recommended.color }} />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[#f0f4ff]">{recommended.label}</h3>
            <p className="text-sm font-medium" style={{ color: recommended.color }}>{recommended.tagline}</p>
          </div>
        </div>

        <p className="text-[#cbd5e1] text-sm leading-relaxed mb-5">{recommended.description}</p>

        <div className="mb-5">
          <div className="text-xs font-bold uppercase tracking-widest text-[#8899bb] mb-3">What&apos;s Included</div>
          <ul className="space-y-2">
            {recommended.includes.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#cbd5e1]">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: recommended.color }} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#080b12] border border-[#182035] rounded-xl p-4 mb-6">
          <span className="text-xs font-bold uppercase tracking-wide text-[#8899bb]">Best For: </span>
          <span className="text-sm text-[#cbd5e1]">{recommended.bestFor}</span>
        </div>

        <Button asChild size="lg" className="w-full font-bold group">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer">
            <PhoneCall className="w-4 h-4 mr-2" />
            {recommended.cta}
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform ml-auto" />
          </a>
        </Button>
      </div>
    </div>
  )
}
