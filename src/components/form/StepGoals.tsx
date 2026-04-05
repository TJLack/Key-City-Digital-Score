'use client'

import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowLeft, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import type { BusinessGoals } from '@/types'

const GOALS_OPTIONS = [
  { value: 'more-leads', label: 'More inbound leads' },
  { value: 'better-leads', label: 'Better quality leads' },
  { value: 'more-reviews', label: 'More Google reviews' },
  { value: 'rank-higher', label: 'Rank higher on Google' },
  { value: 'beat-competitors', label: 'Beat specific competitors' },
  { value: 'reduce-ad-spend', label: 'Reduce paid ad dependency' },
  { value: 'grow-team', label: 'Grow my team / capacity' },
  { value: 'increase-revenue', label: 'Increase revenue per job' },
]

const TIMEFRAME_OPTIONS = [
  { value: '30-days', label: 'Within 30 days' },
  { value: '90-days', label: 'Within 90 days' },
  { value: '6-months', label: 'Within 6 months' },
  { value: '1-year', label: 'Within 1 year' },
]

const TEAM_SIZE_OPTIONS = [
  { value: 'solo', label: 'Just me' },
  { value: '2-5', label: '2–5 employees' },
  { value: '6-15', label: '6–15 employees' },
  { value: '16-50', label: '16–50 employees' },
  { value: '50+', label: '50+ employees' },
]

const SERVICE_AREA_OPTIONS = [
  { value: 'single-city', label: 'Single city' },
  { value: 'metro', label: 'Metro area (multiple cities)' },
  { value: 'county', label: 'County-wide' },
  { value: 'multi-county', label: 'Multiple counties' },
  { value: 'statewide', label: 'Statewide' },
]

const schema = z.object({
  wantsMore: z.array(z.string()).min(1, 'Select at least one goal'),
  timeframe: z.string().min(1, 'Select a timeframe'),
  teamSize: z.string().optional(),
  serviceAreaSize: z.string().min(1, 'Select your service area size'),
})

type FormValues = z.infer<typeof schema>

interface StepGoalsProps {
  onSubmit: (data: BusinessGoals) => void
  onBack: () => void
  businessName: string
}

export default function StepGoals({ onSubmit, onBack, businessName }: StepGoalsProps) {
  const {
    handleSubmit,
    control,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      wantsMore: [],
      timeframe: '',
      teamSize: '',
      serviceAreaSize: '',
    },
  })

  const selectedGoals = watch('wantsMore') || []

  const onFormSubmit = (data: FormValues) => {
    onSubmit({
      wantsMore: data.wantsMore,
      timeframe: data.timeframe,
      teamSize: data.teamSize,
      serviceAreaSize: data.serviceAreaSize,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#f0f4ff] mb-2">
          What does growth look like for {businessName}?
        </h2>
        <p className="text-[#8899bb]">
          Your goals help us tailor the recommendations and prioritize the right actions.
        </p>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Goals */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">
              What do you most want more of? *
            </h3>
          </div>
          <p className="text-sm text-[#8899bb] mb-5">Select all that apply</p>

          <Controller
            name="wantsMore"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GOALS_OPTIONS.map((opt) => {
                  const isChecked = field.value.includes(opt.value)
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                        isChecked
                          ? 'border-[#1a6cf6] bg-[#1a6cf6]/10'
                          : 'border-[#182035] hover:border-[#2a2a3e]'
                      }`}
                    >
                      <Checkbox
                        checked={isChecked}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            field.onChange([...field.value, opt.value])
                          } else {
                            field.onChange(field.value.filter((v: string) => v !== opt.value))
                          }
                        }}
                      />
                      <span className="text-sm text-[#f0f4ff]">{opt.label}</span>
                    </label>
                  )
                })}
              </div>
            )}
          />
          {errors.wantsMore && (
            <p className="text-xs text-[#ef4444] mt-3">{errors.wantsMore.message}</p>
          )}
        </div>

        {/* Timeframe */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6">
          <h3 className="font-semibold text-[#f0f4ff] mb-4">
            When do you want to see results? *
          </h3>
          <Controller
            name="timeframe"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                {TIMEFRAME_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                      field.value === opt.value
                        ? 'border-[#1a6cf6] bg-[#1a6cf6]/10'
                        : 'border-[#182035] hover:border-[#2a2a3e]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        field.value === opt.value
                          ? 'border-[#1a6cf6]'
                          : 'border-[#8899bb]'
                      }`}
                    >
                      {field.value === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-[#1a6cf6]" />
                      )}
                    </div>
                    <input
                      type="radio"
                      value={opt.value}
                      checked={field.value === opt.value}
                      onChange={() => field.onChange(opt.value)}
                      className="sr-only"
                    />
                    <span className="text-sm text-[#f0f4ff]">{opt.label}</span>
                  </label>
                ))}
              </div>
            )}
          />
          {errors.timeframe && (
            <p className="text-xs text-[#ef4444] mt-3">{errors.timeframe.message}</p>
          )}
        </div>

        {/* Team Size */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6">
          <h3 className="font-semibold text-[#f0f4ff] mb-4">
            How big is your team?
          </h3>
          <Controller
            name="teamSize"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {TEAM_SIZE_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                      field.value === opt.value
                        ? 'border-[#1a6cf6] bg-[#1a6cf6]/10'
                        : 'border-[#182035] hover:border-[#2a2a3e]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        field.value === opt.value
                          ? 'border-[#1a6cf6]'
                          : 'border-[#8899bb]'
                      }`}
                    >
                      {field.value === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-[#1a6cf6]" />
                      )}
                    </div>
                    <input
                      type="radio"
                      value={opt.value}
                      checked={field.value === opt.value}
                      onChange={() => field.onChange(opt.value)}
                      className="sr-only"
                    />
                    <span className="text-sm text-[#f0f4ff]">{opt.label}</span>
                  </label>
                ))}
              </div>
            )}
          />
        </div>

        {/* Service Area */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6">
          <h3 className="font-semibold text-[#f0f4ff] mb-4">
            How large is your service area? *
          </h3>
          <Controller
            name="serviceAreaSize"
            control={control}
            render={({ field }) => (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICE_AREA_OPTIONS.map((opt) => (
                  <label
                    key={opt.value}
                    className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                      field.value === opt.value
                        ? 'border-[#1a6cf6] bg-[#1a6cf6]/10'
                        : 'border-[#182035] hover:border-[#2a2a3e]'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors ${
                        field.value === opt.value
                          ? 'border-[#1a6cf6]'
                          : 'border-[#8899bb]'
                      }`}
                    >
                      {field.value === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-[#1a6cf6]" />
                      )}
                    </div>
                    <input
                      type="radio"
                      value={opt.value}
                      checked={field.value === opt.value}
                      onChange={() => field.onChange(opt.value)}
                      className="sr-only"
                    />
                    <span className="text-sm text-[#f0f4ff]">{opt.label}</span>
                  </label>
                ))}
              </div>
            )}
          />
          {errors.serviceAreaSize && (
            <p className="text-xs text-[#ef4444] mt-3">{errors.serviceAreaSize.message}</p>
          )}
        </div>

        <div className="flex gap-4">
          <Button
            type="button"
            variant="secondary"
            size="lg"
            className="flex-1"
            onClick={onBack}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <Button
            type="submit"
            size="lg"
            className="flex-1 font-bold group"
            disabled={isSubmitting}
          >
            Generate My Scorecard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </form>
    </motion.div>
  )
}
