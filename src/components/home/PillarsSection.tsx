'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

const pillars = [
  {
    title: 'Vibrant Society',
    subtitle: 'Strong roots, fulfilling lives',
    description:
      'Promoting Islamic values, enhancing quality of life, and building a vibrant society with strong families and an empowered social system.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    color: '#039569',
    stats: [
      { label: 'Quality of Life Index', value: '82%' },
      { label: 'Cultural Events', value: '2,400+' },
    ],
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&q=80',
  },
  {
    title: 'Thriving Economy',
    subtitle: 'Rewarding opportunities through investment',
    description:
      'Creating a diversified economy, fostering innovation, enabling business growth, and attracting global investment and partnerships.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: '#039569',
    stats: [
      { label: 'Non-oil GDP', value: '50%' },
      { label: 'FDI Inflow', value: '$100B+' },
    ],
    image: 'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=600&q=80',
  },
  {
    title: 'Ambitious Nation',
    subtitle: 'Effectively governed with citizen empowerment',
    description:
      'Building an effective, transparent, and accountable government that serves citizens and enables the private and nonprofit sectors.',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21V7l9-4 9 4v14M9 21V11m6 10V11" />
      </svg>
    ),
    color: '#D4A574',
    stats: [
      { label: 'E-Government Index', value: 'Top 10' },
      { label: 'Transparency Score', value: '91%' },
    ],
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
  },
]

export default function PillarsSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#1B6B4A]/5 rounded-full blur-[120px]" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-20">
          <span className="text-royal-green text-sm font-semibold tracking-widest uppercase">
            Three Pillars
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            The Foundation of
            <br />
            <span className="bg-gold bg-clip-text text-transparent">
              Our Vision
            </span>
          </h2>
          <p className="mt-6 text-lg text-gray-text max-w-2xl mx-auto">
            Three interconnected themes that define our path to a prosperous,
            inclusive, and forward-looking kingdom.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <AnimatedSection key={pillar.title} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full rounded-3xl overflow-hidden border border-gray-border bg-white/[0.02] backdrop-blur-sm"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${pillar.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {pillar.title}
                  </h3>
                  <p
                    className="text-sm font-medium mb-4"
                    style={{ color: pillar.color }}
                  >
                    {pillar.subtitle}
                  </p>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">
                    {pillar.description}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {pillar.stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-white/[0.03] border border-white/5 p-3"
                      >
                        <p className="text-lg font-bold text-white">
                          {stat.value}
                        </p>
                        <p className="text-xs text-white/40">{stat.label}</p>
                      </div>
                    ))}
                  </div>

                  <button
                    className="flex items-center gap-2 text-sm font-semibold transition-colors"
                    style={{ color: pillar.color }}
                  >
                    Learn More
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-[2px] opacity-50"
                  style={{
                    background: `linear-gradient(to right, transparent, ${pillar.color}, transparent)`,
                  }}
                />
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
