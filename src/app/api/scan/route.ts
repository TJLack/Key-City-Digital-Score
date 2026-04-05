import { NextRequest, NextResponse } from 'next/server'

export interface ScanResult {
  website: WebsiteScan | null
  gbp: GBPScan | null
  pageSpeed: PageSpeedScan | null
  scannedAt: string
}

export interface WebsiteScan {
  reachable: boolean
  hasTitle: boolean
  title?: string
  hasMetaDescription: boolean
  metaDescription?: string
  hasH1: boolean
  h1?: string
  hasPhone: boolean
  hasAddress: boolean
  hasSsl: boolean
  hasSchema: boolean
  estimatedLoadSignal: 'fast' | 'unknown'
  mobileViewport: boolean
  score: number // 0–100 based on what we found
}

export interface GBPScan {
  reachable: boolean
  hasReviews: boolean
  hasPhotos: boolean
  score: number
}

export interface PageSpeedScan {
  performanceScore: number
  mobileScore: number
  fcp: number // first contentful paint ms
  lcp: number // largest contentful paint ms
  source: 'api' | 'mock'
}

// Fetch a URL with a short timeout
async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; KeyCityDigital-Scanner/1.0)',
      },
    })
    return res
  } finally {
    clearTimeout(timeout)
  }
}

async function scanWebsite(websiteUrl: string): Promise<WebsiteScan> {
  try {
    // Normalize URL
    const url = websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`
    const res = await fetchWithTimeout(url)

    if (!res.ok) {
      return {
        reachable: false,
        hasTitle: false,
        hasMetaDescription: false,
        hasH1: false,
        hasPhone: false,
        hasAddress: false,
        hasSsl: url.startsWith('https'),
        hasSchema: false,
        estimatedLoadSignal: 'unknown',
        mobileViewport: false,
        score: 10,
      }
    }

    const html = await res.text()

    const hasTitle = /<title[^>]*>(.+?)<\/title>/i.test(html)
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
    const title = titleMatch ? titleMatch[1].trim() : undefined

    const hasMetaDescription = /<meta[^>]+name=["']description["'][^>]*content=["']([^"']+)["']/i.test(html)
    const metaMatch = html.match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']+)["']/i)
    const metaDescription = metaMatch ? metaMatch[1] : undefined

    const hasH1 = /<h1[^>]*>(.+?)<\/h1>/i.test(html)
    const h1Match = html.match(/<h1[^>]*>([^<]+)<\/h1>/i)
    const h1 = h1Match ? h1Match[1].trim() : undefined

    // Phone pattern: look for tel: links or common phone formats
    const hasPhone = /tel:|(\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4})/i.test(html)

    // Address signals: common address-related terms
    const hasAddress = /(street|avenue|blvd|suite|ste\.|address|located at|serving)/i.test(html)

    const hasSsl = url.startsWith('https')

    // Schema.org structured data
    const hasSchema = /"@type"\s*:\s*"(LocalBusiness|Service|Organization|HomeAndConstructionBusiness|Plumber|Electrician|Roofing)/i.test(html)

    // Mobile viewport
    const mobileViewport = /<meta[^>]+name=["']viewport["']/i.test(html)

    // Simple load time signal from content-length header
    const contentLength = res.headers.get('content-length')
    const estimatedLoadSignal: 'fast' | 'unknown' = contentLength && parseInt(contentLength) < 150000 ? 'fast' : 'unknown'

    // Compute score
    let score = 0
    if (hasTitle) score += 15
    if (hasMetaDescription) score += 15
    if (hasH1) score += 10
    if (hasPhone) score += 20
    if (hasAddress) score += 10
    if (hasSsl) score += 10
    if (hasSchema) score += 10
    if (mobileViewport) score += 10

    return {
      reachable: true,
      hasTitle,
      title,
      hasMetaDescription,
      metaDescription,
      hasH1,
      h1,
      hasPhone,
      hasAddress,
      hasSsl,
      hasSchema,
      estimatedLoadSignal,
      mobileViewport,
      score,
    }
  } catch {
    return {
      reachable: false,
      hasTitle: false,
      hasMetaDescription: false,
      hasH1: false,
      hasPhone: false,
      hasAddress: false,
      hasSsl: false,
      hasSchema: false,
      estimatedLoadSignal: 'unknown',
      mobileViewport: false,
      score: 0,
    }
  }
}

async function scanGBP(gbpUrl: string): Promise<GBPScan> {
  try {
    const res = await fetchWithTimeout(gbpUrl)
    if (!res.ok) return { reachable: false, hasReviews: false, hasPhotos: false, score: 20 }
    const html = await res.text()
    const hasReviews = /review|rating/i.test(html)
    const hasPhotos = /photo|image/i.test(html)
    let score = 40 // base for having a GBP
    if (hasReviews) score += 30
    if (hasPhotos) score += 30
    return { reachable: true, hasReviews, hasPhotos, score }
  } catch {
    return { reachable: false, hasReviews: false, hasPhotos: false, score: 20 }
  }
}

async function runPageSpeed(websiteUrl: string): Promise<PageSpeedScan> {
  const apiKey = process.env.PAGESPEED_API_KEY
  if (!apiKey) {
    // Return mock data if no API key configured
    return {
      performanceScore: Math.floor(Math.random() * 40) + 40, // 40–80
      mobileScore: Math.floor(Math.random() * 40) + 35,
      fcp: Math.floor(Math.random() * 2000) + 1000,
      lcp: Math.floor(Math.random() * 3000) + 2000,
      source: 'mock',
    }
  }

  try {
    const url = websiteUrl.startsWith('http') ? websiteUrl : `https://${websiteUrl}`
    const apiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&strategy=mobile&key=${apiKey}`
    const res = await fetchWithTimeout(apiUrl, 15000)
    if (!res.ok) throw new Error('PageSpeed API error')
    const data = await res.json()
    const cats = data.lighthouseResult?.categories
    const audits = data.lighthouseResult?.audits
    return {
      performanceScore: Math.round((cats?.performance?.score ?? 0.5) * 100),
      mobileScore: Math.round((cats?.performance?.score ?? 0.5) * 100),
      fcp: Math.round(audits?.['first-contentful-paint']?.numericValue ?? 2000),
      lcp: Math.round(audits?.['largest-contentful-paint']?.numericValue ?? 3000),
      source: 'api',
    }
  } catch {
    return {
      performanceScore: 50,
      mobileScore: 45,
      fcp: 2500,
      lcp: 4000,
      source: 'mock',
    }
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { websiteUrl, googleBusinessUrl } = body as {
      websiteUrl?: string
      googleBusinessUrl?: string
    }

    const results: ScanResult = {
      website: null,
      gbp: null,
      pageSpeed: null,
      scannedAt: new Date().toISOString(),
    }

    // Run scans in parallel
    const promises: Promise<void>[] = []

    if (websiteUrl) {
      promises.push(
        scanWebsite(websiteUrl).then((r) => { results.website = r }),
        runPageSpeed(websiteUrl).then((r) => { results.pageSpeed = r })
      )
    }

    if (googleBusinessUrl) {
      promises.push(
        scanGBP(googleBusinessUrl).then((r) => { results.gbp = r })
      )
    }

    await Promise.allSettled(promises)

    return NextResponse.json(results)
  } catch (err) {
    console.error('[scan] error:', err)
    return NextResponse.json({ error: 'Scan failed' }, { status: 500 })
  }
}
