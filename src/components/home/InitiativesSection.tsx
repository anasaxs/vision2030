'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import GradientButton from '@/components/ui/GradientButton'

const initiatives = [
  {
    title: 'NEOM',
    category: 'Mega Project',
    description:
      'A $500 billion mega-city project designed as a blueprint for sustainable living, advanced technology, and a new model for urban development.',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80',
    status: 'In Progress',
    progress: 65,
    color: '#10B981',
  },
  {
    title: 'Green Saudi Initiative',
    category: 'Sustainability',
    description:
      'An ambitious environmental initiative to combat climate change through 10 billion tree plantings, renewable energy, and emission reduction targets.',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80',
    status: 'Active',
    progress: 42,
    color: '#1B6B4A',
  },
  {
    title: 'Red Sea Global',
    category: 'Tourism',
    description:
      'A luxury regenerative tourism destination spanning 28,000 km² across an archipelago of 90+ islands, offering world-class experiences.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
    status: 'In Progress',
    progress: 58,
    color: '#D4A853',
  },
  {
    title: 'ROSHN',
    category: 'Housing',
    description:
      'National community developer building integrated, sustainable communities with homes, parks, schools, and commercial areas across the Kingdom.',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
    status: 'Active',
    progress: 71,
    color: '#10B981',
  },
  {
    title: 'Diriyah Gate',
    category: 'Heritage & Culture',
    description:
      'Transforming the birthplace of the Saudi state into a world-class cultural and lifestyle destination celebrating Arabian heritage.',
    image: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?w=600&q=80',
    status: 'In Progress',
    progress: 55,
    color: '#1B6B4A',
  },
  {
    title: 'SPARK',
    category: 'Energy & Industry',
    description:
      'King Salman Energy Park — a global energy and industrial hub integrating the entire energy supply chain in a 50 km² development.',
    image: '/images/grid-image.png',
    status: 'Active',
    progress: 48,
    color: '#D4A853',
  },
]

export default function InitiativesSection() {
  return (
    <section className="relative py-32 bg-[#0A0A0A]">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4A853]/5 rounded-full blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimatedSection className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-[#10B981] text-sm font-semibold tracking-widest uppercase">
              Featured Initiatives
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              Transforming{' '}
              <span className="bg-gradient-to-r from-[#D4A853] to-[#F0C674] bg-clip-text text-transparent">
                the Kingdom
              </span>
            </h2>
            <p className="mt-4 text-white/50 max-w-lg">
              Landmark projects and programs driving economic diversification,
              sustainable development, and global competitiveness.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <GradientButton href="/initiatives" variant="secondary">
              View All Initiatives
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </GradientButton>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((item, index) => (
            <AnimatedSection key={item.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-2xl overflow-hidden border border-gray-border bg-white/[0.02] backdrop-blur-sm h-full flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 "
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  <div className="absolute inset-0  to-transparent" />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span
                      className="rounded-full border-2 px-3 py-1 text-xs font-semibold tracking-wide text-white shadow-[0_2px_14px_rgba(0,0,0,0.45)] backdrop-blur-md bg-[#0A1628]/90"
                      style={{ borderColor: item.color }}
                    >
                      {item.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/10 text-white backdrop-blur-xl">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      {item.status}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-white/40 text-sm leading-relaxed mb-6 flex-1">
                    {item.description}
                  </p>

                  {/* Progress */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-white/40">Progress</span>
                      <span
                        className="text-xs font-semibold"
                        style={{ color: item.color }}
                      >
                        {item.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(to right, ${item.color}, ${item.color}80)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
