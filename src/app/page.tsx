'use client'

import { useState, useCallback, useRef } from 'react'
import LandingSection from '@/components/landing/LandingSection'
import MultiStepForm from '@/components/form/MultiStepForm'
import AnalysisLoader from '@/components/analysis/AnalysisLoader'
import GatedPreview from '@/components/shared/GatedPreview'
import ResultsDashboard from '@/components/results/ResultsDashboard'
import { generateScorecard } from '@/lib/scoring/engine'
import { applyRealScanData } from '@/lib/scoring/scan-merger'
import { submitLead } from '@/lib/leads'
import type { AppStep, BusinessInfo, BusinessGoals, ScorecardData } from '@/types'
import type { ScanResult } from '@/app/api/scan/route'

export default function Home() {
  const [step, setStep] = useState<AppStep>('landing')
  const [businessInfo, setBusinessInfo] = useState<BusinessInfo | null>(null)
  const [scorecard, setScorecard] = useState<ScorecardData | null>(null)
  // Hold scan results until the loader animation completes
  const pendingScanRef = useRef<ScanResult | null>(null)
  const pendingScorecardRef = useRef<ScorecardData | null>(null)

  const goto = (s: AppStep) => {
    setStep(s)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStart = useCallback(() => goto('business-info'), [])

  const handleSubmitBusinessInfo = useCallback((data: BusinessInfo) => {
    setBusinessInfo(data)
    goto('goals')
  }, [])

  const handleSubmitGoals = useCallback(async (goals: BusinessGoals) => {
    if (!businessInfo) return
    goto('analyzing')

    // Generate base scorecard from form inputs immediately
    const base = generateScorecard(businessInfo, goals)
    pendingScorecardRef.current = base

    // Kick off real scan in parallel (non-blocking — animation waits anyway)
    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          websiteUrl: businessInfo.websiteUrl,
          googleBusinessUrl: businessInfo.googleBusinessUrl,
        }),
      })
      if (res.ok) {
        const scanData: ScanResult = await res.json()
        pendingScanRef.current = scanData
        // Merge real data into scorecard
        pendingScorecardRef.current = applyRealScanData(base, scanData)
      }
    } catch {
      // Scan failed — use base scorecard as-is
    }
  }, [businessInfo])

  const handleAnalysisComplete = useCallback(() => {
    const final = pendingScorecardRef.current
    if (final) {
      setScorecard(final)
      // Submit lead (non-blocking)
      submitLead(final).catch(() => {})
    }
    goto('preview')
  }, [])

  const handleUnlock = useCallback(() => goto('results'), [])

  const handleBack = useCallback(() => {
    if (step === 'goals') goto('business-info')
    else if (step === 'business-info') goto('landing')
  }, [step])

  if (step === 'landing') return <LandingSection onStart={handleStart} />

  if (step === 'business-info' || step === 'goals') {
    return (
      <MultiStepForm
        currentStep={step}
        businessInfo={businessInfo}
        onSubmitBusinessInfo={handleSubmitBusinessInfo}
        onSubmitGoals={handleSubmitGoals}
        onBack={handleBack}
      />
    )
  }

  if (step === 'analyzing') {
    return (
      <AnalysisLoader
        onComplete={handleAnalysisComplete}
        businessName={businessInfo?.businessName}
      />
    )
  }

  if (step === 'preview' && scorecard) {
    return <GatedPreview scorecard={scorecard} onUnlock={handleUnlock} />
  }

  if (step === 'results' && scorecard) {
    return <ResultsDashboard scorecard={scorecard} />
  }

  return <LandingSection onStart={handleStart} />
}
