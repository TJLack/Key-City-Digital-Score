'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Loader2, BarChart3 } from 'lucide-react'

interface AnalysisLoaderProps {
  onComplete: () => void
  businessName?: string
}

const ANALYSIS_STEPS = [
  { text: 'Scanning website performance...', duration: 400 },
  { text: 'Checking local search visibility...', duration: 450 },
  { text: 'Reviewing SEO fundamentals...', duration: 400 },
  { text: 'Inspecting trust and conversion signals...', duration: 450 },
  { text: 'Analyzing Google Maps presence...', duration: 400 },
  { text: 'Reviewing social media consistency...', duration: 400 },
  { text: 'Estimating missed opportunity...', duration: 500 },
  { text: 'Generating growth score...', duration: 350 },
  { text: 'Building your action plan...', duration: 400 },
]

export default function AnalysisLoader({ onComplete, businessName }: AnalysisLoaderProps) {
  const [currentStepIndex, setCurrentStepIndex] = useState(-1)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>
    let cumulativeTime = 300 // initial delay

    // Show steps one by one
    ANALYSIS_STEPS.forEach((step, index) => {
      timeout = setTimeout(() => {
        setCurrentStepIndex(index)
      }, cumulativeTime)
      cumulativeTime += step.duration

      // Mark previous step complete
      const completionDelay = cumulativeTime - step.duration / 2
      setTimeout(() => {
        if (index > 0) {
          setCompletedSteps((prev) => [...prev, index - 1])
        }
      }, completionDelay)
    })

    // Complete all steps
    const totalTime = cumulativeTime + 200
    setTimeout(() => {
      setCompletedSteps(ANALYSIS_STEPS.map((_, i) => i))
      setCurrentStepIndex(-1)
    }, totalTime - 100)

    // Trigger completion
    setTimeout(() => {
      setIsDone(true)
      setTimeout(onComplete, 600)
    }, totalTime + 300)

    return () => clearTimeout(timeout)
  }, [onComplete])

  const totalProgress = completedSteps.length / ANALYSIS_STEPS.length * 100

  return (
    <div className="min-h-screen bg-[#080b12] flex flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg"
      >
        {/* Header */}
        <div className="text-center mb-10">
          <motion.div
            animate={{ rotate: isDone ? 0 : 360 }}
            transition={{ duration: 2, repeat: isDone ? 0 : Infinity, ease: 'linear' }}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#1a6cf6] to-[#1450c8] flex items-center justify-center mx-auto mb-4 shadow-glow"
          >
            {isDone ? (
              <Check className="w-8 h-8 text-white" strokeWidth={3} />
            ) : (
              <BarChart3 className="w-8 h-8 text-white" />
            )}
          </motion.div>
          <h2 className="text-2xl font-bold text-[#f0f4ff] mb-2">
            {isDone ? 'Your scorecard is ready!' : 'Analyzing your business...'}
          </h2>
          <p className="text-[#8899bb]">
            {isDone
              ? `We found some important insights for ${businessName}`
              : 'Running a full digital presence audit across 8 categories'}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-[#8899bb] mb-2">
            <span>Analysis progress</span>
            <span>{Math.round(totalProgress)}%</span>
          </div>
          <div className="h-2 bg-[#182035] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#1a6cf6] to-[#1450c8] rounded-full"
              animate={{ width: `${totalProgress}%` }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-3">
          {ANALYSIS_STEPS.map((step, index) => {
            const isCompleted = completedSteps.includes(index)
            const isActive = currentStepIndex === index
            const isPending = !isCompleted && !isActive

            return (
              <AnimatePresence key={step.text} mode="wait">
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: isPending && index > currentStepIndex ? 0.3 : 1, x: 0 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-5 h-5 flex-shrink-0">
                    {isCompleted ? (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-5 h-5 rounded-full bg-[#10b981] flex items-center justify-center"
                      >
                        <Check className="w-3 h-3 text-white" strokeWidth={3} />
                      </motion.div>
                    ) : isActive ? (
                      <Loader2 className="w-5 h-5 text-[#1a6cf6] animate-spin" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border border-[#182035]" />
                    )}
                  </div>
                  <span
                    className={`text-sm ${
                      isCompleted
                        ? 'text-[#8899bb] line-through'
                        : isActive
                        ? 'text-[#f0f4ff] font-medium'
                        : 'text-[#8899bb]'
                    }`}
                  >
                    {step.text}
                  </span>
                  {isActive && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-xs text-[#1a6cf6] ml-auto"
                    >
                      running
                    </motion.span>
                  )}
                </motion.div>
              </AnimatePresence>
            )
          })}
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-[#8899bb] mt-6">
          Scoring across 8 categories including SEO, Google Maps, reviews, and conversion.
        </p>
      </motion.div>
    </div>
  )
}
