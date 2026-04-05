import type { ScorecardData } from '@/types'

export interface LeadPayload {
  businessName: string
  ownerName: string
  email: string
  phone: string
  city: string
  state: string
  primaryService: string
  overallScore: number
  grade: string
  recommendedPath: string
  missedRevenueMin: number
  missedRevenueMax: number
  submittedAt: string
  fullScorecardData: ScorecardData
}

/**
 * Submit lead data to configured integrations.
 *
 * TODO: Connect to one or more of the following:
 * - Webhook: process.env.WEBHOOK_URL
 * - Zapier: process.env.ZAPIER_WEBHOOK_URL
 * - GoHighLevel: process.env.GOHIGHLEVEL_API_KEY
 * - Airtable: process.env.AIRTABLE_API_KEY + AIRTABLE_BASE_ID
 * - SendGrid: process.env.SENDGRID_API_KEY (send notification email)
 */
export async function submitLead(scorecard: ScorecardData): Promise<void> {
  const payload: LeadPayload = {
    businessName: scorecard.businessInfo.businessName,
    ownerName: scorecard.businessInfo.ownerName,
    email: scorecard.businessInfo.email,
    phone: scorecard.businessInfo.phone,
    city: scorecard.businessInfo.city,
    state: scorecard.businessInfo.state,
    primaryService: scorecard.businessInfo.primaryService,
    overallScore: scorecard.overallScore,
    grade: scorecard.grade,
    recommendedPath: scorecard.recommendedPath,
    missedRevenueMin: scorecard.missedRevenue.missedRevenueMin,
    missedRevenueMax: scorecard.missedRevenue.missedRevenueMax,
    submittedAt: new Date().toISOString(),
    fullScorecardData: scorecard,
  }

  // Development logging
  console.log('[Lead Captured]', {
    name: payload.ownerName,
    business: payload.businessName,
    email: payload.email,
    service: payload.primaryService,
    score: payload.overallScore,
    grade: payload.grade,
    missedRevenue: `$${payload.missedRevenueMin.toLocaleString()} - $${payload.missedRevenueMax.toLocaleString()}/mo`,
  })

  // TODO: Webhook integration
  // if (process.env.WEBHOOK_URL) {
  //   await fetch(process.env.WEBHOOK_URL, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(payload),
  //   })
  // }

  // TODO: Zapier integration
  // if (process.env.ZAPIER_WEBHOOK_URL) {
  //   await fetch(process.env.ZAPIER_WEBHOOK_URL, {
  //     method: 'POST',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify(payload),
  //   })
  // }

  // TODO: GoHighLevel CRM integration
  // if (process.env.GOHIGHLEVEL_API_KEY) {
  //   await fetch('https://rest.gohighlevel.com/v1/contacts/', {
  //     method: 'POST',
  //     headers: {
  //       'Authorization': `Bearer ${process.env.GOHIGHLEVEL_API_KEY}`,
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({
  //       firstName: payload.ownerName.split(' ')[0],
  //       lastName: payload.ownerName.split(' ').slice(1).join(' '),
  //       email: payload.email,
  //       phone: payload.phone,
  //       customField: {
  //         businessName: payload.businessName,
  //         service: payload.primaryService,
  //         score: payload.overallScore,
  //       },
  //     }),
  //   })
  // }

  // TODO: Airtable integration
  // if (process.env.AIRTABLE_API_KEY && process.env.AIRTABLE_BASE_ID) {
  //   await fetch(`https://api.airtable.com/v0/${process.env.AIRTABLE_BASE_ID}/Leads`, {
  //     method: 'POST',
  //     headers: {
  //       'Authorization': `Bearer ${process.env.AIRTABLE_API_KEY}`,
  //       'Content-Type': 'application/json',
  //     },
  //     body: JSON.stringify({ fields: payload }),
  //   })
  // }

  // TODO: SendGrid email notification
  // if (process.env.SENDGRID_API_KEY) {
  //   // Send notification email to team
  //   // Send welcome/scorecard email to lead
  // }
}
