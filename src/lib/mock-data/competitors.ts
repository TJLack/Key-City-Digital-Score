import type { CompetitorData } from '@/types'

// Mock competitor names by service type
export const competitorNamesByService: Record<string, string[]> = {
  'Roofing': ['ProRoof Solutions', 'Summit Roofing Co', 'TrustRoof Experts', 'Premier Roofing Group'],
  'HVAC': ['AirComfort Pros', 'Climate Masters HVAC', 'TempRight Solutions', 'BreezeControl Systems'],
  'Plumbing': ['FlowRight Plumbing', 'AquaFix Pros', 'ClearPipe Solutions', 'TrustPlumb Services'],
  'Electrical': ['PowerGrid Electricians', 'BrightWire Electric', 'Volt Solutions', 'SafeCircuit Pros'],
  'Pressure Washing': ['ShineRight Washing', 'BlastClean Pros', 'AquaShine Services', 'PowerWash Elite'],
  'House Cleaning': ['SparkleClean Pros', 'PristineHome Services', 'CleanEdge Maids', 'TrustClean Co'],
  'Landscaping': ['GreenScape Pros', 'LawnMaster Services', 'NatureLook Landscapes', 'ProGreen Lawn Care'],
  'Fencing': ['FenceLine Pros', 'SturdiPost Fencing', 'ProBound Fence Co', 'SecureLine Fencing'],
  'Remodeling': ['BuildRight Remodeling', 'DreamHome Renovations', 'ProCraft Builders', 'Elevated Remodels'],
  'Concrete': ['SolidBase Concrete', 'PourRight Solutions', 'DuraCrete Pros', 'ClearPath Concrete'],
  'Window & Door': ['ClearView Windows', 'ProPanel Doors & Windows', 'LightFrame Solutions', 'ViewMaster Windows'],
  'Junk Removal': ['HaulAway Pros', 'JunkGone Today', 'ClearSpace Solutions', 'ClutterFree Hauling'],
  'Foundation Repair': ['SolidGround Repair', 'TrustBase Foundation', 'StructurePro Solutions', 'DeepRoot Repairs'],
  'Pest Control': ['ShieldPest Control', 'ClearZone Exterminators', 'ProGuard Pest Services', 'BugFree Experts'],
  'Pool Service': ['CrystalClear Pools', 'AquaPro Services', 'BlueWave Pool Care', 'SplashRight Pools'],
  'General Home Services': ['HomeRight Services', 'ProFix Home Experts', 'TrustHome Solutions', 'AllPro Home Care'],
}

export function generateCompetitors(
  service: string,
  yourScore: number,
  yourWebsiteScore: number,
  yourSeoScore: number
): CompetitorData[] {
  const names = competitorNamesByService[service] || competitorNamesByService['General Home Services']

  // Generate 3 competitors
  const competitors: CompetitorData[] = [
    {
      name: names[0],
      overallScore: Math.min(95, yourScore + Math.floor(Math.random() * 20) + 10),
      websiteScore: Math.min(95, yourWebsiteScore + Math.floor(Math.random() * 15) + 10),
      seoScore: Math.min(95, yourSeoScore + Math.floor(Math.random() * 15) + 10),
      reviewCount: Math.floor(Math.random() * 150) + 80,
      avgRating: parseFloat((4.5 + Math.random() * 0.4).toFixed(1)),
      mapPackPresence: true,
      adPresence: Math.random() > 0.3,
    },
    {
      name: names[1],
      overallScore: Math.max(30, yourScore + Math.floor(Math.random() * 20) - 5),
      websiteScore: Math.max(30, yourWebsiteScore + Math.floor(Math.random() * 10) - 5),
      seoScore: Math.max(25, yourSeoScore + Math.floor(Math.random() * 10) - 5),
      reviewCount: Math.floor(Math.random() * 80) + 40,
      avgRating: parseFloat((4.0 + Math.random() * 0.5).toFixed(1)),
      mapPackPresence: Math.random() > 0.4,
      adPresence: Math.random() > 0.5,
    },
    {
      name: names[2],
      overallScore: Math.max(25, yourScore - Math.floor(Math.random() * 15) - 5),
      websiteScore: Math.max(25, yourWebsiteScore - Math.floor(Math.random() * 10)),
      seoScore: Math.max(20, yourSeoScore - Math.floor(Math.random() * 10)),
      reviewCount: Math.floor(Math.random() * 50) + 15,
      avgRating: parseFloat((3.8 + Math.random() * 0.5).toFixed(1)),
      mapPackPresence: Math.random() > 0.6,
      adPresence: false,
    },
  ]

  return competitors
}
