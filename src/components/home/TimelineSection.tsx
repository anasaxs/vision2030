'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

const milestones = [
  {
    year: '2016',
    title: 'Vision Launched',
    description: 'Vision 2030 officially announced by Crown Prince Mohammed bin Salman, setting the roadmap for national transformation.',
    status: 'completed',
    color: '#10B981',
  },
  {
    year: '2018',
    title: 'Entertainment & Tourism',
    description: 'General Entertainment Authority established, first cinemas opened, and tourism visa program launched.',
    status: 'completed',
    color: '#10B981',
  },
  {
    year: '2020',
    title: 'G20 Presidency',
    description: 'Saudi Arabia presided over the G20, showcasing global leadership amid unprecedented challenges.',
    status: 'completed',
    color: '#10B981',
  },
  {
    year: '2022',
    title: 'Mega Projects Accelerate',
    description: 'NEOM, The Line, Red Sea Global, and other giga-projects entered advanced construction phases.',
    status: 'completed',
    color: '#10B981',
  },
  {
    year: '2025',
    title: 'Digital Transformation',
    description: '70% cashless economy target, advanced e-government services, and AI strategy implementation.',
    status: 'current',
    color: '#D4A853',
  },
  {
    year: '2030',
    title: 'Vision Realized',
    description: 'Full realization of a diversified, innovation-driven economy with world-class quality of life.',
    status: 'target',
    color: '#1B6B4A',
  },
]

export default function TimelineSection() {
  return (
    <section className="relative py-32 bg-black overflow-hidden">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#10B981]/5 rounded-full blur-[120px] -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-20">
          <span className="text-[#D4A853] text-sm font-semibold tracking-widest uppercase">
            Our Journey
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
            Key Milestones{' '}
            <span className="bg-gold bg-clip-text text-transparent">
              & Targets
            </span>
          </h2>
        </AnimatedSection>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent md:-translate-x-px" />

          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <AnimatedSection
                key={milestone.year}
                delay={index * 0.1}
                direction={index % 2 === 0 ? 'left' : 'right'}
              >
                <div
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                    }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ml-20 md:ml-0 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'
                      }`}
                  >
                    <div
                      className={`inline-block ${index % 2 === 0 ? 'md:ml-auto' : ''
                        }`}
                    >
                      <span
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-3"
                        style={{
                          backgroundColor: `${milestone.color}15`,
                          color: milestone.color,
                          border: `1px solid ${milestone.color}25`,
                        }}
                      >
                        {milestone.status === 'completed' && '✓ Achieved'}
                        {milestone.status === 'current' && '● Current'}
                        {milestone.status === 'target' && '◎ Target'}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {milestone.title}
                    </h3>
                    <p className="text-white/40 text-sm leading-relaxed max-w-md">
                      {milestone.description}
                    </p>
                  </div>

                  {/* Center node */}
                  <div className="absolute left-8 md:left-1/2 md:-translate-x-1/2 flex flex-col items-center">
                    <motion.div
                      whileInView={{ scale: [0.5, 1] }}
                      viewport={{ once: true }}
                      className="relative"
                    >
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center font-bold text-lg backdrop-blur-xl z-10 relative"
                        style={{
                          backgroundColor: `${milestone.color}15`,
                          color: milestone.color,
                          border: `1px solid ${milestone.color}30`,
                        }}
                      >
                        {milestone.year}
                      </div>
                      {milestone.status === 'current' && (
                        <div
                          className="absolute -inset-2 rounded-2xl animate-pulse"
                          style={{
                            backgroundColor: `${milestone.color}10`,
                            border: `1px solid ${milestone.color}20`,
                          }}
                        />
                      )}
                    </motion.div>
                  </div>

                  {/* Empty spacer for alignment */}
                  <div className="flex-1 hidden md:block" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
