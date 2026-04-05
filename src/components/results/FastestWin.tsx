'use client'

import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

interface FastestWinProps {
  fastestWin: string
}

export default function FastestWin({ fastestWin }: FastestWinProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="relative overflow-hidden rounded-2xl border border-[#10b981]/40 bg-gradient-to-r from-[#10b981]/10 to-[#10b981]/5 p-5 sm:p-6"
    >
      {/* Subtle glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ boxShadow: 'inset 0 0 30px rgba(16,185,129,0.06)' }} />

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-[#10b981]/20 border border-[#10b981]/30 flex items-center justify-center">
          <Zap className="w-5 h-5 text-[#10b981]" />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-bold uppercase tracking-widest text-[#10b981]">Fastest Win</span>
          </div>
          <p className="text-[#f0f4ff] text-sm sm:text-base leading-relaxed font-medium">
            {fastestWin}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
