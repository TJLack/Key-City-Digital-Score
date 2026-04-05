'use client'

import { useForm, Controller, type Resolver } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { ArrowRight, Globe, Building2, MapPin, Wrench, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { BusinessInfo } from '@/types'

const SERVICE_OPTIONS = [
  'Roofing',
  'HVAC',
  'Plumbing',
  'Electrical',
  'Pressure Washing',
  'House Cleaning',
  'Landscaping',
  'Fencing',
  'Remodeling',
  'Concrete',
  'Window & Door',
  'Junk Removal',
  'Foundation Repair',
  'Pest Control',
  'Pool Service',
  'General Home Services',
]

const BUDGET_OPTIONS = [
  'Under $500/mo',
  '$500–$1,000/mo',
  '$1,000–$2,500/mo',
  '$2,500–$5,000/mo',
  '$5,000–$10,000/mo',
  '$10,000+/mo',
]

const US_STATES = [
  'AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA',
  'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD',
  'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ',
  'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC',
  'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY',
]

const schema = z.object({
  businessName: z.string().min(2, 'Business name is required'),
  ownerName: z.string().min(2, 'Your name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  websiteUrl: z.string().optional(),
  googleBusinessUrl: z.string().optional(),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  primaryService: z.string().min(1, 'Select your primary service'),
  monthlyMarketingBudget: z.string().min(1, 'Select your marketing budget'),
  monthlyAdSpend: z.string().default(''),
  monthlyLeads: z.string().optional(),
  averageJobValue: z.string().optional(),
  biggestFrustration: z.string().min(5, 'Tell us your biggest frustration'),
  currentMarketing: z.object({
    seo: z.boolean().default(false),
    googleAds: z.boolean().default(false),
    metaAds: z.boolean().default(false),
    socialMedia: z.boolean().default(false),
    emailSms: z.boolean().default(false),
  }),
})

// Use z.infer which gives the output type (defaults applied)
type FormValues = z.infer<typeof schema>

interface StepBusinessInfoProps {
  onSubmit: (data: BusinessInfo) => void
}

const marketingOptions = [
  { key: 'seo' as const, label: 'SEO / Organic search' },
  { key: 'googleAds' as const, label: 'Google Ads / PPC' },
  { key: 'metaAds' as const, label: 'Facebook / Instagram Ads' },
  { key: 'socialMedia' as const, label: 'Social media (organic)' },
  { key: 'emailSms' as const, label: 'Email or SMS marketing' },
]

export default function StepBusinessInfo({ onSubmit }: StepBusinessInfoProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(schema) as Resolver<FormValues>,
    defaultValues: {
      currentMarketing: {
        seo: false,
        googleAds: false,
        metaAds: false,
        socialMedia: false,
        emailSms: false,
      },
    },
  })

  const onFormSubmit = (data: FormValues) => {
    onSubmit({
      ...data,
      websiteUrl: data.websiteUrl || '',
      googleBusinessUrl: data.googleBusinessUrl || '',
      monthlyAdSpend: data.monthlyAdSpend || '',
      secondaryServices: [],
      topKeywords: [],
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
          Tell us about your business
        </h2>
        <p className="text-[#8899bb]">
          This info helps us generate accurate, personalized insights for your market.
        </p>
      </div>

      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Business Details */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Building2 className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">Business Details</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="businessName">Business Name *</Label>
              <Input
                id="businessName"
                placeholder="Smith Roofing Co."
                {...register('businessName')}
              />
              {errors.businessName && (
                <p className="text-xs text-[#ef4444]">{errors.businessName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="ownerName">Your Name *</Label>
              <Input
                id="ownerName"
                placeholder="John Smith"
                {...register('ownerName')}
              />
              {errors.ownerName && (
                <p className="text-xs text-[#ef4444]">{errors.ownerName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@smithroofing.com"
                {...register('email')}
              />
              {errors.email && (
                <p className="text-xs text-[#ef4444]">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="(555) 123-4567"
                {...register('phone')}
              />
              {errors.phone && (
                <p className="text-xs text-[#ef4444]">{errors.phone.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">Service Location</h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="city">Primary City *</Label>
              <Input
                id="city"
                placeholder="Austin"
                {...register('city')}
              />
              {errors.city && (
                <p className="text-xs text-[#ef4444]">{errors.city.message}</p>
              )}
            </div>

            <div className="space-y-2 col-span-2 sm:col-span-1">
              <Label htmlFor="state">State *</Label>
              <Controller
                name="state"
                control={control}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger id="state">
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      {US_STATES.map((s) => (
                        <SelectItem key={s} value={s}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.state && (
                <p className="text-xs text-[#ef4444]">{errors.state.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Online Presence */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Globe className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">Online Presence</h3>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="websiteUrl">Website URL</Label>
              <Input
                id="websiteUrl"
                placeholder="https://yourwebsite.com"
                {...register('websiteUrl')}
              />
              <p className="text-xs text-[#8899bb]">Leave blank if you do not have a website</p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="googleBusinessUrl">Google Business Profile URL</Label>
              <Input
                id="googleBusinessUrl"
                placeholder="https://maps.google.com/..."
                {...register('googleBusinessUrl')}
              />
              <p className="text-xs text-[#8899bb]">Optional — helps us score your GBP presence</p>
            </div>
          </div>
        </div>

        {/* Service & Budget */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">Services & Budget</h3>
          </div>

          <div className="space-y-2">
            <Label htmlFor="primaryService">Primary Service *</Label>
            <Controller
              name="primaryService"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id="primaryService">
                    <SelectValue placeholder="Select your primary service" />
                  </SelectTrigger>
                  <SelectContent>
                    {SERVICE_OPTIONS.map((s) => (
                      <SelectItem key={s} value={s}>{s}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.primaryService && (
              <p className="text-xs text-[#ef4444]">{errors.primaryService.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthlyMarketingBudget">Monthly Marketing Budget *</Label>
            <Controller
              name="monthlyMarketingBudget"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger id="monthlyMarketingBudget">
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUDGET_OPTIONS.map((b) => (
                      <SelectItem key={b} value={b}>{b}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {errors.monthlyMarketingBudget && (
              <p className="text-xs text-[#ef4444]">{errors.monthlyMarketingBudget.message}</p>
            )}
          </div>
        </div>

        {/* Revenue Metrics */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-4 h-4 text-[#1a6cf6]" />
            <h3 className="font-semibold text-[#f0f4ff]">Revenue Metrics</h3>
            <span className="text-xs text-[#8899bb] ml-1">(Optional — improves accuracy)</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="monthlyLeads">Monthly Leads (approx.)</Label>
              <Input
                id="monthlyLeads"
                type="number"
                placeholder="e.g. 20"
                {...register('monthlyLeads')}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="averageJobValue">Average Job Value ($)</Label>
              <Input
                id="averageJobValue"
                type="number"
                placeholder="e.g. 1500"
                {...register('averageJobValue')}
              />
            </div>
          </div>
        </div>

        {/* Current Marketing */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6 space-y-4">
          <h3 className="font-semibold text-[#f0f4ff] mb-4">
            What marketing are you currently doing?
          </h3>
          <p className="text-sm text-[#8899bb] -mt-2 mb-4">Check all that apply</p>

          <div className="space-y-3">
            {marketingOptions.map((opt) => (
              <Controller
                key={opt.key}
                name={`currentMarketing.${opt.key}`}
                control={control}
                render={({ field }) => (
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={`marketing-${opt.key}`}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <Label htmlFor={`marketing-${opt.key}`} className="font-normal cursor-pointer">
                      {opt.label}
                    </Label>
                  </div>
                )}
              />
            ))}
          </div>
        </div>

        {/* Biggest Frustration */}
        <div className="bg-[#0e1422] border border-[#182035] rounded-xl p-6">
          <div className="space-y-2">
            <Label htmlFor="biggestFrustration">
              What is your biggest marketing frustration right now? *
            </Label>
            <Textarea
              id="biggestFrustration"
              placeholder="e.g. I spend money on ads but don't know if they're working. Competitors seem to show up everywhere and I can't figure out why..."
              {...register('biggestFrustration')}
            />
            {errors.biggestFrustration && (
              <p className="text-xs text-[#ef4444]">{errors.biggestFrustration.message}</p>
            )}
          </div>
        </div>

        <Button
          type="submit"
          size="lg"
          className="w-full font-bold group"
          disabled={isSubmitting}
        >
          Continue to Step 2
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>
      </form>
    </motion.div>
  )
}
