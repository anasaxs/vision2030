'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import CountUpNumber from '@/components/ui/CountUpNumber'

type Category = 'All' | 'Economy' | 'Society' | 'Government' | 'Infrastructure'

interface ProgramStat {
  label: string
  value: number
  suffix?: string
}

interface Program {
  title: string
  slug: string
  category: Category
  description: string
  stats: ProgramStat[]
  progress: number
}

const programs: Program[] = [
  {
    title: 'Financial Sector Development Program',
    slug: 'fsdp',
    category: 'Economy',
    description:
      'Developing a diversified and effective financial sector to support the development of the national economy and diversify its sources of income.',
    stats: [
      { label: 'GDP Contribution', value: 5.2, suffix: '%' },
      { label: 'Financial Inclusion', value: 96, suffix: '%' },
    ],
    progress: 72,
  },
  {
    title: 'Housing Program',
    slug: 'housing',
    category: 'Society',
    description:
      'Providing access to adequate and affordable housing for Saudi families and increasing homeownership rates across the Kingdom.',
    stats: [
      { label: 'Homeownership Rate', value: 63, suffix: '%' },
      { label: 'Units Delivered', value: 540, suffix: 'K' },
    ],
    progress: 67,
  },
  {
    title: 'Fiscal Balance Program',
    slug: 'fiscal-balance',
    category: 'Economy',
    description:
      'Achieving fiscal balance through revenue diversification, expenditure efficiency, and non-oil revenue growth.',
    stats: [
      { label: 'Non-oil Revenue', value: 362, suffix: 'B SAR' },
      { label: 'Budget Efficiency', value: 88, suffix: '%' },
    ],
    progress: 81,
  },
  {
    title: 'National Industrial Development and Logistics Program',
    slug: 'nidlp',
    category: 'Infrastructure',
    description:
      'Transforming Saudi Arabia into a leading industrial powerhouse and global logistics hub connecting three continents.',
    stats: [
      { label: 'Industrial GDP', value: 12, suffix: '%' },
      { label: 'Logistics Index', value: 3.8, suffix: '' },
    ],
    progress: 58,
  },
  {
    title: 'National Transformation Program',
    slug: 'ntp',
    category: 'Government',
    description:
      'Building an effective, transparent, accountable, and high-performing government through operational excellence.',
    stats: [
      { label: 'Digital Services', value: 97, suffix: '%' },
      { label: 'Satisfaction Rate', value: 82, suffix: '%' },
    ],
    progress: 75,
  },
  {
    title: 'Human Capability Development Program',
    slug: 'hcdp',
    category: 'Society',
    description:
      'Preparing Saudi citizens for the future job market by enhancing education, training, and lifelong learning opportunities.',
    stats: [
      { label: 'Training Seats', value: 1.2, suffix: 'M' },
      { label: 'Employment Rate', value: 62, suffix: '%' },
    ],
    progress: 55,
  },
  {
    title: 'Health Sector Transformation Program',
    slug: 'health',
    category: 'Society',
    description:
      'Restructuring the health sector to improve access, quality, and efficiency of healthcare services across the Kingdom.',
    stats: [
      { label: 'Coverage', value: 98, suffix: '%' },
      { label: 'Facilities', value: 2400, suffix: '+' },
    ],
    progress: 64,
  },
  {
    title: 'Quality of Life Program',
    slug: 'quality-of-life',
    category: 'Society',
    description:
      'Improving the quality of life for citizens and residents by developing cultural, entertainment, sports, and tourism sectors.',
    stats: [
      { label: 'Entertainment Venues', value: 350, suffix: '+' },
      { label: 'Events Hosted', value: 5200, suffix: '+' },
    ],
    progress: 69,
  },
  {
    title: 'Hajj & Umrah Program',
    slug: 'hajj-umrah',
    category: 'Infrastructure',
    description:
      'Enabling pilgrims to perform Hajj and Umrah in comfort and ease while enriching their spiritual and cultural experience.',
    stats: [
      { label: 'Pilgrims Served', value: 30, suffix: 'M+' },
      { label: 'Satisfaction', value: 94, suffix: '%' },
    ],
    progress: 77,
  },
  {
    title: 'Privatization Program',
    slug: 'privatization',
    category: 'Economy',
    description:
      'Enhancing the role of the private sector by privatizing government services and assets to improve efficiency.',
    stats: [
      { label: 'Sectors Targeted', value: 16, suffix: '' },
      { label: 'Private Investment', value: 45, suffix: 'B SAR' },
    ],
    progress: 48,
  },
  {
    title: 'National Companies Promotion Program',
    slug: 'national-companies',
    category: 'Economy',
    description:
      'Supporting Saudi national companies to become regional and global champions driving economic growth.',
    stats: [
      { label: 'Companies Supported', value: 72, suffix: '' },
      { label: 'Market Expansion', value: 34, suffix: '%' },
    ],
    progress: 52,
  },
  {
    title: 'Shareek Program',
    slug: 'shareek',
    category: 'Economy',
    description:
      'Strengthening partnerships between the public and private sectors to boost private sector contribution to GDP.',
    stats: [
      { label: 'Private GDP Share', value: 65, suffix: '%' },
      { label: 'Investments', value: 5, suffix: 'T SAR' },
    ],
    progress: 61,
  },
]

const categories: Category[] = ['All', 'Economy', 'Society', 'Government', 'Infrastructure']

const categoryColors: Record<Category, string> = {
  All: 'bg-white/10 text-white',
  Economy: 'bg-[#10B981]/10 text-[#10B981]',
  Society: 'bg-[#D4A853]/10 text-[#D4A853]',
  Government: 'bg-blue-500/10 text-blue-400',
  Infrastructure: 'bg-purple-500/10 text-purple-400',
}

export default function ProgramsGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  const filteredPrograms =
    activeCategory === 'All'
      ? programs
      : programs.filter((p) => p.category === activeCategory)

  return (
    <div className="bg-black text-white">
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[160px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-28 text-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full text-xs font-medium bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 tracking-wider uppercase">
              Our Initiatives and Programs
            </span>
          </AnimatedSection>
          <AnimatedSection>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Our Programs
            </h1>
            <div className="flex flex-wrap justify-center gap-3 pt-10">

              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === cat
                    ? 'bg-royal-green text-white font-bold border-transparent shadow-royal-green/20'
                    : 'bg-white/[0.02] text-white/60 border-gray-border hover:border-gray-border hover:text-white'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>


      {/* Programs Grid */}
      <motion.div
        layout
        className="mx-auto grid max-w-7xl auto-rows-fr grid-cols-1 items-stretch gap-6 px-6 pb-16 pt-6 md:grid-cols-2 lg:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredPrograms.map((program) => (
            <motion.div
              key={program.slug}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="flex h-full min-h-0 flex-col"
            >
              <Link
                href={`/programs/${program.slug}`}
                className="group flex h-full min-h-0 flex-col"
              >
                <div className="relative flex h-full min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 shadow-sm ring-1 ring-inset ring-white/5 transition-all duration-300 hover:border-royal-green/50 hover:bg-white/[0.05] hover:shadow-[0_8px_40px_-10px_rgba(3,149,105,0.35)] hover:ring-royal-green/25">
                  <span
                    className={`mb-4 inline-block max-w-fit rounded-full px-3 py-1 text-xs font-medium ${categoryColors[program.category as Category]
                      }`}
                  >
                    {program.category}
                  </span>

                  <h3 className="mb-4 min-h-[80px] line-clamp-2 text-[32px] font-semibold leading-snug transition-colors duration-300 group-hover:text-royal-green">
                    {program.title}
                  </h3>

                  <p className="line-clamp-2 text-sm text-white/50">
                    {program.description}
                  </p>

                  <div className="mt-auto flex flex-col gap-5 pt-5">
                    <div className="grid grid-cols-2 gap-4">
                      {program.stats.map((stat) => (
                        <div key={stat.label}>
                          <div className="text-xl font-bold text-[#10B981]">
                            <CountUpNumber
                              end={stat.value}
                              suffix={stat.suffix}
                              decimals={stat.value % 1 !== 0 ? 1 : 0}
                            />
                          </div>
                          <div className="mt-0.5 text-xs text-white/40">{stat.label}</div>
                        </div>
                      ))}
                    </div>

                    <div>
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-xs text-white/40">Progress</span>
                        <span className="text-xs font-medium text-[#10B981]">
                          {program.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-[#1B6B4A] to-[#10B981]"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${program.progress}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: 0.2 }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-1 text-sm font-medium text-[#10B981] transition-all group-hover:gap-2">
                      View Details
                      <svg
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
