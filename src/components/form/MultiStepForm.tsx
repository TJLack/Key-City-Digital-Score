'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { BarChart3 } from 'lucide-react'
import ProgressBar from './ProgressBar'
import StepBusinessInfo from './StepBusinessInfo'
import StepGoals from './StepGoals'
import type { BusinessInfo, BusinessGoals } from '@/types'

interface MultiStepFormProps {
  currentStep: 'business-info' | 'goals'
  businessInfo: BusinessInfo | null
  onSubmitBusinessInfo: (data: BusinessInfo) => void
  onSubmitGoals: (data: BusinessGoals) => void
  onBack: () => void
}

const STEP_LABELS = ['Business Info', 'Your Goals']

export default function MultiStepForm({
  currentStep,
  businessInfo,
  onSubmitBusinessInfo,
  onSubmitGoals,
  onBack,
}: MultiStepFormProps) {
  const stepNumber = currentStep === 'business-info' ? 1 : 2

  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col">
      {/* Header */}
      <header className="border-b border-[#182035] px-6 py-4 sticky top-0 z-40 bg-[#080b12]/95 backdrop-blur-sm">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#1a6cf6] to-[#1450c8] flex items-center justify-center">
                <BarChart3 className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="font-bold text-[#f0f4ff] text-sm">Home Service Growth Scorecard</span>
            </div>
          </div>
          <ProgressBar
            currentStep={stepNumber}
            totalSteps={2}
            labels={STEP_LABELS}
          />
        </div>
      </header>

      {/* Form Content */}
      <main className="flex-1 px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {currentStep === 'business-info' && (
              <motion.div
                key="business-info"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <StepBusinessInfo onSubmit={onSubmitBusinessInfo} />
              </motion.div>
            )}
            {currentStep === 'goals' && (
              <motion.div
                key="goals"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <StepGoals
                  onSubmit={onSubmitGoals}
                  onBack={onBack}
                  businessName={businessInfo?.businessName || 'your business'}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  )
}
