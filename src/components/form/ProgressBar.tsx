'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

interface ProgressBarProps {
  currentStep: number
  totalSteps: number
  labels?: string[]
}

export default function ProgressBar({ currentStep, totalSteps, labels }: ProgressBarProps) {
  const percent = (currentStep / totalSteps) * 100

  return (
    <div className="w-full">
      {/* Step indicators */}
      {labels && (
        <div className="flex justify-between mb-3">
          {labels.map((label, i) => {
            const stepNum = i + 1
            const isCompleted = stepNum < currentStep
            const isActive = stepNum === currentStep
            return (
              <div key={label} className="flex flex-col items-center gap-1">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    isCompleted
                      ? 'bg-[#10b981] text-white'
                      : isActive
                      ? 'bg-[#1a6cf6] text-white shadow-glow'
                      : 'bg-[#182035] text-[#8899bb]'
                  }`}
                >
                  {isCompleted ? <Check className="w-3.5 h-3.5" strokeWidth={3} /> : stepNum}
                </div>
                <span
                  className={`text-xs hidden sm:block ${
                    isActive ? 'text-[#f0f4ff]' : 'text-[#8899bb]'
                  }`}
                >
                  {label}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Progress bar */}
      <div className="relative h-1.5 bg-[#182035] rounded-full overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1a6cf6] to-[#1450c8] rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>

      <div className="flex justify-between mt-2">
        <span className="text-xs text-[#8899bb]">Step {currentStep} of {totalSteps}</span>
        <span className="text-xs text-[#1a6cf6] font-medium">{Math.round(percent)}% complete</span>
      </div>
    </div>
  )
}
