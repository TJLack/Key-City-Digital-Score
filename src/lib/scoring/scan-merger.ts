/**
 * Merges real scan data into an already-generated scorecard.
 * Real signals override parts of the mock scoring to make results more accurate.
 */
import type { ScorecardData } from '@/types'
import type { ScanResult } from '@/app/api/scan/route'

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val))
}

export function applyRealScanData(scorecard: ScorecardData, scan: ScanResult): ScorecardData {
  const updated = structuredClone(scorecard) as ScorecardData

  const websiteCategory = updated.categoryScores.find((c) => c.category === 'Website Performance')
  const seoCategory = updated.categoryScores.find((c) => c.category === 'Local SEO')
  const mapsCategory = updated.categoryScores.find((c) => c.category === 'Google Maps / GBP')

  // --- Website Performance ---
  if (scan.website) {
    const ws = scan.website
    if (websiteCategory) {
      if (!ws.reachable) {
        // Website is down / unreachable — big penalty
        websiteCategory.score = clamp(websiteCategory.score - 30, 5, 100)
        websiteCategory.explanation = 'Your website was unreachable during our scan. This could mean it is down or blocking automated checks.'
        websiteCategory.status = 'critical'
        websiteCategory.priority = 'high'
      } else {
        // Apply real signals
        let adjustment = 0
        if (!ws.hasTitle) adjustment -= 10
        if (!ws.hasMetaDescription) adjustment -= 10
        if (!ws.hasH1) adjustment -= 5
        if (!ws.hasPhone) adjustment -= 10
        if (!ws.hasSsl) adjustment -= 15
        if (!ws.mobileViewport) adjustment -= 10
        if (ws.hasSchema) adjustment += 10
        if (ws.hasPhone) adjustment += 5

        websiteCategory.score = clamp(ws.score + (websiteCategory.score * 0.3) + adjustment, 5, 100)
        websiteCategory.score = Math.round(websiteCategory.score)

        // Update explanation with real findings
        const issues: string[] = []
        if (!ws.hasTitle) issues.push('missing title tag')
        if (!ws.hasMetaDescription) issues.push('no meta description')
        if (!ws.hasH1) issues.push('no H1 heading')
        if (!ws.hasPhone) issues.push('no phone number visible')
        if (!ws.hasSsl) issues.push('not on HTTPS')
        if (!ws.mobileViewport) issues.push('no mobile viewport meta tag')

        if (issues.length > 0) {
          websiteCategory.explanation = `Real scan found: ${issues.join(', ')}. These need to be fixed to improve conversions and SEO.`
        } else if (ws.hasSchema) {
          websiteCategory.explanation = 'Your website has strong foundational elements including structured data. Focus on conversion optimization.'
        } else {
          websiteCategory.explanation = 'Your website is reachable with decent basics. Adding structured data and improving conversion signals will help.'
        }
      }
    }

    // Update SEO category based on real signals
    if (seoCategory) {
      let seoAdjustment = 0
      if (ws.hasSchema) seoAdjustment += 8
      if (ws.hasTitle) seoAdjustment += 5
      if (ws.hasMetaDescription) seoAdjustment += 5
      if (!ws.hasSsl) seoAdjustment -= 10
      if (!ws.hasH1) seoAdjustment -= 8
      seoCategory.score = clamp(seoCategory.score + seoAdjustment, 5, 100)
      seoCategory.score = Math.round(seoCategory.score)
    }
  }

  // --- PageSpeed ---
  if (scan.pageSpeed && websiteCategory) {
    const ps = scan.pageSpeed
    const mobileScore = ps.mobileScore
    let speedAdjustment = 0
    if (mobileScore < 30) speedAdjustment = -15
    else if (mobileScore < 50) speedAdjustment = -8
    else if (mobileScore > 70) speedAdjustment = 5
    else if (mobileScore > 85) speedAdjustment = 10

    websiteCategory.score = clamp(websiteCategory.score + speedAdjustment, 5, 100)
    websiteCategory.score = Math.round(websiteCategory.score)

    if (mobileScore < 50) {
      websiteCategory.explanation += ` Page speed is slow (mobile score: ${mobileScore}/100), which hurts both SEO and conversions.`
      websiteCategory.nextStep = 'Fix page speed issues first — compress images, enable caching, and reduce render-blocking scripts.'
    }
  }

  // --- GBP scan ---
  if (scan.gbp && mapsCategory) {
    const gbp = scan.gbp
    if (!gbp.reachable) {
      mapsCategory.score = clamp(mapsCategory.score - 15, 5, 100)
      mapsCategory.explanation = 'Your Google Business Profile URL was not accessible. Make sure it is claimed and verified.'
    } else {
      let gbpAdjustment = 0
      if (gbp.hasReviews) gbpAdjustment += 10
      if (gbp.hasPhotos) gbpAdjustment += 8
      mapsCategory.score = clamp(mapsCategory.score + gbpAdjustment, 5, 100)
      mapsCategory.score = Math.round(mapsCategory.score)
    }
  }

  // Recompute overall score after adjustments
  const weights = [0.2, 0.2, 0.15, 0.15, 0.08, 0.1, 0.07, 0.05]
  updated.overallScore = Math.round(
    updated.categoryScores.reduce((acc, cat, i) => acc + cat.score * (weights[i] ?? 0.1), 0)
  )

  // Update grade and label based on new overall score
  updated.grade = updated.overallScore >= 90 ? 'A'
    : updated.overallScore >= 75 ? 'B'
    : updated.overallScore >= 55 ? 'C'
    : updated.overallScore >= 40 ? 'D'
    : 'F'

  return updated
}
