'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import GradientButton from '@/components/ui/GradientButton'

export default function CTASection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-[#1B6B4A]/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-[#D4A853]/10 rounded-full blur-[150px]" />

      <div className="relative max-w-5xl mx-auto px-6">
        <AnimatedSection className="text-center">
          <motion.div
            initial={{ scale: 0.95 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-xl p-12 md:p-20 overflow-hidden"
          >
            {/* Decorative corner accents */}
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#10B981]/30 rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#D4A853]/30 rounded-br-3xl" />

            <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
              Unlock Opportunities in
              <br />
              <span className="bg-white bg-clip-text text-transparent">
                Saudi Arabia
              </span>
            </h2>

            <p className="mt-6 text-lg text-white/50 max-w-2xl mx-auto">
              Join the most ambitious national transformation program in the
              world. Explore investment opportunities, explore data insights, and
              discover how you can be part of the journey.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <GradientButton href="/programs" variant="green" size="lg">
                Explore Programs
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </GradientButton>
              <GradientButton href="/reports" variant="gold" size="lg">
                Download Reports
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </GradientButton>
            </div>

            {/* Partner logos placeholder */}
            <div className="mt-16 pt-10 border-t border-white/5">
              <p className="text-xs text-white/30 uppercase tracking-widest mb-6">
                Trusted by global partners
              </p>
              <div className="flex items-center justify-center gap-10 flex-wrap opacity-40">
                {['PIF', 'ARAMCO', 'SABIC', 'STC', 'ACWA Power', 'SNB'].map(
                  (name) => (
                    <span
                      key={name}
                      className="text-white text-sm font-bold tracking-wider"
                    >
                      {name}
                    </span>
                  )
                )}
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  )
}
