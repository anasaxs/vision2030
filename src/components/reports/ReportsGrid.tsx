'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import GradientButton from '@/components/ui/GradientButton'

const filterTabs = ['All', 'Annual Reports', 'Sector Reports', 'Data Briefs', 'Media'] as const
type FilterTab = (typeof filterTabs)[number]

interface Report {
  type: FilterTab
  title: string
  date: string
  description: string
  fileSize: string
}

const reports: Report[] = [
  {
    type: 'Annual Reports',
    title: 'Vision 2030 Annual Report 2024',
    date: 'March 2024',
    description:
      'Comprehensive overview of Vision 2030 achievements, milestones, and key performance indicators for the fiscal year 2024.',
    fileSize: '24.5 MB',
  },
  {
    type: 'Sector Reports',
    title: 'Financial Sector Report Q4 2024',
    date: 'January 2025',
    description:
      'Quarterly analysis of financial sector reforms, fintech growth, and capital market developments under the Financial Sector Development Program.',
    fileSize: '12.3 MB',
  },
  {
    type: 'Sector Reports',
    title: 'Tourism Impact Assessment 2024',
    date: 'December 2024',
    description:
      'Assessment of tourism sector performance including visitor statistics, revenue metrics, and infrastructure development progress.',
    fileSize: '18.7 MB',
  },
  {
    type: 'Data Briefs',
    title: 'Digital Economy Brief',
    date: 'November 2024',
    description:
      'Key statistics and insights on digital transformation, e-commerce growth, and technology adoption across the Kingdom.',
    fileSize: '6.2 MB',
  },
  {
    type: 'Sector Reports',
    title: 'National Industrial Strategy Update',
    date: 'October 2024',
    description:
      'Progress update on the National Industrial Development and Logistics Program (NIDLP) and industrial diversification targets.',
    fileSize: '15.1 MB',
  },
  {
    type: 'Annual Reports',
    title: 'Human Capital Development Report',
    date: 'September 2024',
    description:
      'Analysis of workforce development, education reforms, Saudization progress, and skills training program outcomes.',
    fileSize: '20.8 MB',
  },
  {
    type: 'Sector Reports',
    title: 'Energy Sector Transition Report',
    date: 'August 2024',
    description:
      'Overview of renewable energy deployment, carbon reduction initiatives, and the transition toward a sustainable energy mix.',
    fileSize: '14.6 MB',
  },
  {
    type: 'Data Briefs',
    title: 'Investment Landscape Report 2024',
    date: 'July 2024',
    description:
      'Detailed analysis of foreign direct investment trends, private sector growth, and the evolving investment climate in Saudi Arabia.',
    fileSize: '9.4 MB',
  },
]

const pressReleases = [
  {
    title: 'Vision 2030 Achieves 80% of Phase Two Targets Ahead of Schedule',
    date: 'March 15, 2025',
  },
  {
    title: 'Saudi Arabia Welcomes Record 30 Million Tourists in 2024',
    date: 'February 28, 2025',
  },
  {
    title: 'NEOM Industrial City Phase One Officially Opens',
    date: 'February 10, 2025',
  },
]

function getTypeBadgeColor(type: string) {
  switch (type) {
    case 'Annual Reports':
      return 'bg-[#10B981]/10 text-[#10B981] border-[#10B981]/20'
    case 'Sector Reports':
      return 'bg-[#D4A853]/10 text-[#D4A853] border-[#D4A853]/20'
    case 'Data Briefs':
      return 'bg-blue-500/10 text-blue-400 border-blue-500/20'
    case 'Media':
      return 'bg-purple-500/10 text-purple-400 border-purple-500/20'
    default:
      return 'bg-white/5 text-white/60 border-white/10'
  }
}

export default function ReportsGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All')

  const filtered =
    activeFilter === 'All' ? reports : reports.filter((r) => r.type === activeFilter)

  return (
    <>
      {/* Featured Report */}
      <AnimatedSection className="mb-16">
        <div className="bg-gradient-to-br from-[#1B6B4A]/10 to-[#10B981]/50 border border-[#10B981]/20 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex-1">
              <span className="inline-block px-3 py-1 mb-4 rounded-full text-xs font-medium bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20">
                Featured Report
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Vision 2030 Annual Report 2024
              </h2>
              <p className="text-white max-w-xl mb-2" style={{ color: '#fff' }}>
                The definitive guide to Saudi Arabia&apos;s transformation journey. Explore the
                milestones, metrics, and momentum driving the Kingdom&apos;s bold vision forward.
              </p>
              <p className="text-xs" style={{ color: '#fff', opacity: 0.7 }}>PDF &middot; 24.5 MB &middot; Published March 2024</p>
            </div>
            <div className="flex gap-3">
              <GradientButton href="#" variant="primary" size="md">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
                  />
                </svg>
                Download PDF
              </GradientButton>
              <GradientButton href="#" variant="outline" size="md">
                View Online
              </GradientButton>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Filter Tabs */}
      <AnimatedSection className="mb-10">
        <div className="flex flex-wrap justify-center gap-3">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${activeFilter === tab
                ? 'bg-gold text-white font-bold border-transparent shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                : 'bg-white/[0.02] text-white/60 border-white/5 hover:border-white/20 hover:text-white'
                }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </AnimatedSection>

      {/* Reports Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mb-20">
        <AnimatePresence mode="popLayout">
          {filtered.map((report, index) => (
            <motion.div
              key={report.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, delay: index * 0.05 }}
              className="group bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:border-white/15 transition-all duration-500 hover:shadow-[0_0_40px_rgba(16,185,129,0.05)] flex flex-col"
            >
              {/* Type Badge */}
              <span
                className={`inline-block self-start px-3 py-1 mb-4 rounded-full text-xs font-medium border ${getTypeBadgeColor(report.type)}`}
              >
                {report.type}
              </span>

              <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#10B981] transition-colors">
                {report.title}
              </h3>

              <p className="text-xs text-white/30 mb-3">{report.date}</p>

              <p className="text-sm text-white/50 mb-5 line-clamp-3 flex-1">
                {report.description}
              </p>

              <div className="flex items-center justify-between text-xs text-white/30 mb-4">
                <span>PDF</span>
                <span>{report.fileSize}</span>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-3 py-2 rounded-lg text-xs font-medium bg-royal-green text-white hover:shadow-royal-green/20 transition-all flex items-center justify-center gap-1.5">
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"
                    />
                  </svg>
                  Download PDF
                </button>
                <button className="flex-1 px-3 py-2 rounded-lg text-xs font-medium border border-white/10 text-white hover:border-white/30 hover:text-white transition-all">
                  View Online
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Media Center */}
      <AnimatedSection className="mb-20">
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
          Media Center
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Press Releases */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#10B981]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
                />
              </svg>
              Latest Press Releases
            </h3>
            <div className="space-y-4">
              {pressReleases.map((pr) => (
                <div
                  key={pr.title}
                  className="group/pr flex items-start gap-3 p-3 rounded-lg hover:bg-white/[0.02] transition-colors cursor-pointer"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#10B981] mt-2 shrink-0" />
                  <div>
                    <p className="text-sm text-white/70 group-hover/pr:text-white transition-colors">
                      {pr.title}
                    </p>
                    <p className="text-xs text-white/30 mt-1">{pr.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photo Gallery Teaser */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
              <svg
                className="w-5 h-5 text-[#D4A853]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Photo Gallery
            </h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[
                'https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?w=300&h=200&fit=crop',
                'https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=300&h=200&fit=crop',
                'https://images.unsplash.com/photo-1466442929976-97f336a657be?w=300&h=200&fit=crop',
                'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop',
                '/images/hero-image.png',
                'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=300&h=200&fit=crop',
              ].map((src, i) => (
                <div key={i} className="relative aspect-square rounded-lg overflow-hidden group/img">
                  <img
                    src={src}
                    alt={`Gallery image ${i + 1}`}
                    className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover/img:bg-black/10 transition-colors" />
                </div>
              ))}
            </div>
            <button className="w-full py-2.5 rounded-lg text-sm font-medium border border-white/10 text-white/60 hover:border-[#D4A853]/30 hover:text-[#D4A853] transition-all">
              View Full Gallery
            </button>
          </div>
        </div>
      </AnimatedSection>

      {/* Newsletter Signup */}
      <AnimatedSection>
        <div className="bg-gradient-to-r from-[#1B6B4A]/80 to-[#333]/50  rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Stay Informed
          </h2>
          <p className=" max-w-lg mx-auto mb-8" style={{ color: '#fff' }}>
            Subscribe to receive the latest reports, publications, and updates on Vision 2030
            progress directly in your inbox.
          </p>


          {/* todo: fix border of the input and button and text color */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-5 py-3 rounded-full bg-white/[0.05] border border-white/10 text-white placeholder:text-white/30 outline-none focus:border-[#10B981]/50 transition-colors"
            />
            <button className="bg-royal-green px-7 py-3 rounded-full bg-gradient-to-r text-white font-semibold hover:shadow-[0_0_30px_rgba(16,185,129,0.3)] transition-all">
              Subscribe
            </button>
          </div>
          <p className="text-xs text-white/30 mt-4" style={{ color: '#fff' }}>
            We respect your privacy. Unsubscribe at any time.
          </p>
        </div>
      </AnimatedSection>
    </>
  )
}
