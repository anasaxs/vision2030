'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'

const categories = [
  'All',
  'Mega Projects',
  'Sustainability',
  'Tourism',
  'Technology',
  'Infrastructure',
  'Culture',
] as const

type Category = (typeof categories)[number]

interface Initiative {
  title: string
  category: Category
  tags: string[]
  description: string
  keyStat: string
  keyStatLabel: string
  progress: number
  status: string
  image: string
}

const initiatives: Initiative[] = [
  {
    title: 'NEOM',
    category: 'Mega Projects',
    tags: ['Mega Project'],
    description:
      'A $500 billion mega-city project on the Red Sea coast, designed as a living laboratory for innovation and a blueprint for sustainable urban living.',
    keyStat: '$500B',
    keyStatLabel: 'Investment',
    progress: 65,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&h=500&fit=crop',
  },
  {
    title: 'The Line',
    category: 'Mega Projects',
    tags: ['Urban Innovation'],
    description:
      'A 170km linear city with zero cars, zero streets, and zero carbon emissions — redefining urban living within a mirrored facade.',
    keyStat: '170km',
    keyStatLabel: 'Length',
    progress: 45,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=800&h=500&fit=crop',
  },
  {
    title: 'Red Sea Global',
    category: 'Tourism',
    tags: ['Tourism'],
    description:
      'A luxury regenerative tourism destination spanning 90+ pristine islands, redefining sustainable travel on the Red Sea coast.',
    keyStat: '90+',
    keyStatLabel: 'Islands',
    progress: 58,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=500&fit=crop',
  },
  {
    title: 'Diriyah Gate',
    category: 'Culture',
    tags: ['Heritage'],
    description:
      'A UNESCO World Heritage site transformation into one of the world\'s greatest gathering places, celebrating the birthplace of the Saudi state.',
    keyStat: 'UNESCO',
    keyStatLabel: 'Heritage Site',
    progress: 55,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=800&h=500&fit=crop',
  },
  {
    title: 'ROSHN',
    category: 'Infrastructure',
    tags: ['Housing'],
    description:
      'Saudi Arabia\'s national community developer, building integrated urban communities with 100,000+ homes across the Kingdom.',
    keyStat: '100K+',
    keyStatLabel: 'Homes',
    progress: 71,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=500&fit=crop',
  },
  {
    title: 'King Abdullah Financial District',
    category: 'Infrastructure',
    tags: ['Finance'],
    description:
      'A world-class financial hub spanning 1.6 million sqm in the heart of Riyadh, anchoring the Kingdom\'s position as a global financial center.',
    keyStat: '1.6M sqm',
    keyStatLabel: 'Area',
    progress: 82,
    status: 'Near Completion',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=500&fit=crop',
  },
  {
    title: 'SPARK',
    category: 'Technology',
    tags: ['Energy'],
    description:
      'The King Salman Energy Park (SPARK) — a 50km² integrated energy industrial city designed to localize the energy supply chain.',
    keyStat: '50km\u00B2',
    keyStatLabel: 'Area',
    progress: 48,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&h=500&fit=crop',
  },
  {
    title: 'Qiddiya',
    category: 'Culture',
    tags: ['Entertainment'],
    description:
      'The capital of entertainment, sports, and the arts — a 334km\u00B2 destination set to become the world\'s largest entertainment city.',
    keyStat: '334km\u00B2',
    keyStatLabel: 'Area',
    progress: 40,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1513106580091-1d82408b8cd6?w=800&h=500&fit=crop',
  },
  {
    title: 'Green Saudi Initiative',
    category: 'Sustainability',
    tags: ['Sustainability'],
    description:
      'An ambitious environmental program targeting 10 billion trees, reducing carbon emissions, and protecting 30% of land and sea areas.',
    keyStat: '10B',
    keyStatLabel: 'Trees Target',
    progress: 42,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=500&fit=crop',
  },
  {
    title: 'Jeddah Tower',
    category: 'Infrastructure',
    tags: ['Architecture'],
    description:
      'Set to become the world\'s tallest structure at over 1km, Jeddah Tower is a bold statement of architectural ambition and engineering excellence.',
    keyStat: '1km',
    keyStatLabel: 'Height',
    progress: 35,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1478860409698-8707f313ee8b?w=800&h=500&fit=crop',
  },
  {
    title: 'AlUla',
    category: 'Tourism',
    tags: ['Tourism', 'Heritage'],
    description:
      'A 22,561km\u00B2 open-air living museum, home to Hegra — Saudi Arabia\'s first UNESCO World Heritage Site — blending ancient history with modern luxury.',
    keyStat: '22,561km\u00B2',
    keyStatLabel: 'Area',
    progress: 60,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=800&h=500&fit=crop',
  },
  {
    title: 'Saudi Space Agency',
    category: 'Technology',
    tags: ['Technology'],
    description:
      'Establishing the Kingdom\'s presence in space exploration, satellite technology, and aerospace innovation for a diversified future.',
    keyStat: 'SSA',
    keyStatLabel: 'Agency',
    progress: 38,
    status: 'In Progress',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&h=500&fit=crop',
  },
]

const categoryMapping: Record<Category, string[]> = {
  All: [],
  'Mega Projects': ['Mega Project', 'Urban Innovation'],
  Sustainability: ['Sustainability'],
  Tourism: ['Tourism'],
  Technology: ['Technology', 'Energy'],
  Infrastructure: ['Housing', 'Finance', 'Architecture'],
  Culture: ['Heritage', 'Entertainment'],
}

function getProgressColor(progress: number) {
  if (progress >= 75) return 'bg-[#10B981]'
  if (progress >= 50) return 'bg-[#D4A853]'
  return 'bg-white/40'
}

function getStatusColor(status: string) {
  if (status === 'Near Completion') {
    // High-contrast green for strong status indication
    return 'text-white bg-[#039569] border-[#027155] shadow-inner shadow-[#039569]/30'
  }
  // High-contrast gold for active/in progress
  return 'text-[#0F1D32] bg-[#D4A853] border-[#F0C674] shadow-lg shadow-[#F0C674]/30'
}

export default function InitiativesGrid() {
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  const filtered =
    activeCategory === 'All'
      ? initiatives
      : initiatives.filter((i) =>
        i.tags.some((tag) => categoryMapping[activeCategory]?.includes(tag))
      )

  return (
    <>
      {/* Category Filter Tabs */}
      <AnimatedSection className="mb-12">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${activeCategory === cat
                ? 'bg-royal-green text-white font-bold border-transparent shadow-royal-green/20'
                : 'bg-white/[0.02] text-white border-white/5 hover:border-white/20 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Initiatives Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group bg-white/[0.02] border border-gray-border rounded-2xl overflow-hidden hover:border-gray-border hover:shadow-lg hover:shadow-gray-border/20 transition-all duration-500 "
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={initiative.image}
                  alt={initiative.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-transparent to-transparent" />

                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-[#333]/60 text-white backdrop-blur-sm">
                    {initiative.tags[0]}
                  </span>
                </div>

                {/* Status Badge */}
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium border border-gray-border backdrop-blur-sm ${getStatusColor(initiative.status)}`}
                  >
                    {initiative.status}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2">
                  {initiative.title}
                </h3>
                <p className="text-sm  mb-4 line-clamp-2">
                  {initiative.description}
                </p>

                {/* Key Stat */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="px-3 py-1.5 bg-royal-green/10 rounded-lg border border-royal-green/20">
                    <span className="text-[#10B981] font-bold text-lg">{initiative.keyStat}</span>
                  </div>
                  <span className="text-xs text-white/40 uppercase tracking-wider">
                    {initiative.keyStatLabel}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-white" >Progress</span>
                    <span className="text-xs font-semibold text-white">
                      {initiative.progress}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${initiative.progress}%` }}
                      transition={{ duration: 1, delay: 0.2 + index * 0.05 }}
                      className={`h-full rounded-full ${getProgressColor(initiative.progress)}`}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Bottom Stats Bar */}
      <AnimatedSection className="mt-20" delay={0.3}>
        <div className="bg-black border border-gray-border rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-[#10B981] mb-1">52</div>
              <div className="text-sm text-white/50">Active Initiatives</div>
            </div>
            <div className="md:border-x md:border-white/5">
              <div className="text-3xl font-bold text-[#D4A853] mb-1">$1.2T</div>
              <div className="text-sm text-white/50">Total Investment</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-[#10B981] mb-1">3.2M</div>
              <div className="text-sm text-white/50">Jobs Target</div>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </>
  )
}
