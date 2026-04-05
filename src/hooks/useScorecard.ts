'use client'

import { useState, useCallback } from 'react'
import type { BusinessInfo, BusinessGoals, ScorecardData, AppStep } from '@/types'
import { generateScorecard } from '@/lib/scoring/engine'
import { submitLead } from '@/lib/leads'

export function useScorecard() {
  const [currentStep, setCurrentStep] = useState<AppStep>('landing')
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null)
  const [goals, setGoals] = useState<BusinessGoals | null>(null)
  const [scorecard, setScorecard] = useState<ScorecardData | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const goToStep = useCallback((step: AppStep) => {
    setCurrentStep(step)
    // Scroll to top on step change
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

  const startFlow = useCallback(() => {
    goToStep('business-info')
  }, [goToStep])

  const submitBusinessInfo = useCallback((info: BusinessInfo) => {
    setBusinessInfo(info)
    goToStep('goals')
  }, [goToStep])

  const submitGoals = useCallback(
    async (goalsData: BusinessGoals) => {
      if (!businessInfo) return

      setGoals(goalsData)
      goToStep('analyzing')
      setIsGenerating(true)

      // Generate scorecard after a brief delay (handled by loader component timing)
      try {
        const generated = generateScorecard(businessInfo, goalsData)
        setScorecard(generated)

        // Submit lead data in the background
        await submitLead(generated)
      } catch (error) {
        console.error('Error generating scorecard:', error)
      } finally {
        setIsGenerating(false)
      }
    },
    [businessInfo, goToStep]
  )

  const showPreview = useCallback(() => {
    goToStep('preview')
  }, [goToStep])

  const unlockResults = useCallback(() => {
    goToStep('results')
  }, [goToStep])

  const restart = useCallback(() => {
    setCurrentStep('landing')
    setBusinessInfo(null)
    setGoals(null)
    setScorecard(null)
    setIsGenerating(false)
  }, [])

  return {
    currentStep,
    businessInfo,
    goals,
    scorecard,
    isGenerating,
    startFlow,
    submitBusinessInfo,
    submitGoals,
    showPreview,
    unlockResults,
    restart,
  }
}
