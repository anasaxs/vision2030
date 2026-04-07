'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import AnimatedSection from '@/components/ui/AnimatedSection'
import CountUpNumber from '@/components/ui/CountUpNumber'
import GradientButton from '@/components/ui/GradientButton'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
  Filler
)

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const kpis = [
  { label: 'GDP Contribution', value: 5.2, suffix: '%', change: '+1.1%', decimals: 1 },
  { label: 'Financial Inclusion', value: 96, suffix: '%', change: '+8%', decimals: 0 },
  { label: 'Fintech Growth', value: 320, suffix: '%', change: '+320%', decimals: 0, prefix: '+' },
  { label: 'Cashless Transactions', value: 70, suffix: '%', change: '+12%', decimals: 0 },
]

const objectives = [
  {
    icon: '🏦',
    title: 'Enable Financial Institutions',
    description:
      'Strengthen financial institutions to support economic growth and ensure stability across all sectors.',
  },
  {
    icon: '📈',
    title: 'Develop Capital Markets',
    description:
      'Build deep, liquid, and advanced capital markets that attract domestic and foreign investment.',
  },
  {
    icon: '💰',
    title: 'Promote Financial Planning',
    description:
      'Encourage financial literacy and planning to enhance savings and investment culture among citizens.',
  },
  {
    icon: '🔗',
    title: 'Drive Digital Transformation',
    description:
      'Accelerate fintech adoption, open banking, and digital payment solutions across the Kingdom.',
  },
]

const timeline = [
  { year: '2017', title: 'Program Launch', description: 'Official launch of FSDP with strategic framework' },
  { year: '2020', title: 'Fintech Growth', description: 'Rapid growth in fintech licensing and adoption' },
  { year: '2025', title: 'Cashless Economy', description: 'Targeting 70% cashless transactions nationwide' },
  { year: '2030', title: 'Top 10 Hub', description: 'Become a top 10 global financial hub' },
]

const initiatives = [
  {
    title: 'Fintech Strategy',
    description: 'Comprehensive framework to foster fintech innovation and entrepreneurship.',
  },
  {
    title: 'Open Banking',
    description: 'Enabling secure data sharing between financial institutions and third-party providers.',
  },
  {
    title: 'Capital Market Growth',
    description: 'Expanding market access with new instruments and international listings.',
  },
  {
    title: 'Insurance Development',
    description: 'Modernizing the insurance sector through regulation and digital transformation.',
  },
]

const lineChartData = {
  labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
  datasets: [
    {
      label: 'Financial Sector Growth (%)',
      data: [1.2, 2.1, 3.0, 3.8, 4.5, 5.2, 6.0, 7.1, 8.1],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16, 185, 129, 0.1)',
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#10B981',
      pointBorderColor: '#10B981',
      pointRadius: 4,
      pointHoverRadius: 6,
    },
  ],
}

const barChartData = {
  labels: ['Banking', 'Insurance', 'Capital Markets', 'Fintech', 'Others'],
  datasets: [
    {
      label: 'Sector Contribution (%)',
      data: [35, 18, 22, 15, 10],
      backgroundColor: [
        'rgba(16, 185, 129, 0.8)',
        'rgba(212, 168, 83, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(107, 114, 128, 0.8)',
      ],
      borderColor: [
        '#10B981',
        '#D4A853',
        '#3B82F6',
        '#A855F7',
        '#6B7280',
      ],
      borderWidth: 1,
      borderRadius: 6,
    },
  ],
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#0A1628',
      titleColor: '#fff',
      bodyColor: '#fff',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: 'rgba(255,255,255,0.05)' },
      ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 12 } },
    },
    y: {
      grid: { color: 'rgba(255,255,255,0.05)' },
      ticks: { color: 'rgba(255,255,255,0.5)', font: { size: 12 } },
    },
  },
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function FSDPContent() {
  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-28 pb-4">
        <nav className="flex items-center gap-2 text-sm text-white/40">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link href="/programs" className="hover:text-white transition-colors">
            Programs
          </Link>
          <span>/</span>
          <span className="text-white/70">Financial Sector Development Program</span>
        </nav>
      </div>

      {/* Hero */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pt-4 pb-12">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div>
            <div className="inline-block px-3 py-1 rounded-full bg-[#10B981]/10 text-[#10B981] text-xs font-medium mb-4">
              Economy
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Financial Sector
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#D4A853]">
                Development Program
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-2xl">
              Building a diversified and effective financial sector to support national
              economic development, stimulate savings, finance, and investment, and
              position Saudi Arabia as a leading global financial hub.
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.02] text-white text-sm font-medium hover:border-[#10B981]/50 hover:bg-[#10B981]/5 transition-all shrink-0"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Add to My List
          </motion.button>
        </div>
      </AnimatedSection>

      {/* KPI Bar */}
      <AnimatedSection delay={0.1}>
        <div className="max-w-7xl mx-auto px-6 pb-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, i) => (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/[0.02] border border-white/5 rounded-xl p-5 text-center"
              >
                <div className="text-3xl font-bold text-white mb-1">
                  <CountUpNumber
                    end={kpi.value}
                    suffix={kpi.suffix}
                    prefix={kpi.prefix}
                    decimals={kpi.decimals}
                  />
                </div>
                <div className="text-xs text-white/40 mb-2">{kpi.label}</div>
                <span className="inline-block px-2 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] text-xs font-medium">
                  {kpi.change}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Two CTAs */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap gap-4">
          <GradientButton href="/progress" variant="primary">
            Explore Data Dashboard
          </GradientButton>
          <GradientButton href="#reports" variant="outline">
            View Reports
          </GradientButton>
        </div>
      </div>

      {/* Overview Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Program Overview</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              The Financial Sector Development Program aims to create a diversified and
              effective financial sector to support the development of the national
              economy, diversify its sources of income, and stimulate savings, finance,
              and investment. The program works to develop the financial market to become
              an advanced capital market, and promote and enable financial planning.
            </p>
            <p className="text-white/60 leading-relaxed mb-8">
              By driving innovation in fintech, expanding insurance coverage, and
              deepening capital markets, the program positions Saudi Arabia as a
              leading financial center in the region and globally.
            </p>
            <div className="flex flex-wrap gap-3">
              {['Diversify', 'Innovate', 'Attract'].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-[#1B6B4A]/20 to-[#10B981]/20 border border-[#10B981]/20 text-[#10B981] text-sm font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#1B6B4A]/20 to-[#10B981]/10 border border-white/5 flex items-center justify-center overflow-hidden">
              <div className="text-center p-8">
                <div className="text-6xl mb-4">🏛️</div>
                <div className="text-white/40 text-sm">Financial Sector Development</div>
              </div>
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-20 h-20 rounded-full bg-[#10B981]/5 blur-xl" />
              <div className="absolute bottom-4 left-4 w-32 h-32 rounded-full bg-[#D4A853]/5 blur-2xl" />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Strategic Objectives */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white mb-3 text-center">Strategic Objectives</h2>
        <p className="text-white/50 text-center mb-12 max-w-xl mx-auto">
          Four key pillars driving the transformation of Saudi Arabia&apos;s financial sector.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {objectives.map((obj, i) => (
            <motion.div
              key={obj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 hover:bg-white/[0.05] hover:border-white/10 transition-all group"
            >
              <div className="text-3xl mb-4">{obj.icon}</div>
              <h3 className="text-base font-semibold text-white mb-2 group-hover:text-[#10B981] transition-colors">
                {obj.title}
              </h3>
              <p className="text-sm text-white/40 leading-relaxed">{obj.description}</p>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Program Impact - Charts */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white mb-3 text-center">Program Impact</h2>
        <p className="text-white/50 text-center mb-12 max-w-xl mx-auto">
          Measurable progress in financial sector development since the program&apos;s inception.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Fintech Licenses', value: 82, suffix: '+' },
            { label: 'Assets Under Mgmt', value: 2.8, suffix: 'T SAR', decimals: 1 },
            { label: 'Market Cap Growth', value: 145, suffix: '%' },
            { label: 'Insurance Penetration', value: 2.4, suffix: '%', decimals: 1 },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/[0.02] border border-white/5 rounded-xl p-4 text-center"
            >
              <div className="text-2xl font-bold text-[#10B981]">
                <CountUpNumber end={stat.value} suffix={stat.suffix} decimals={stat.decimals || 0} />
              </div>
              <div className="text-xs text-white/40 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Line Chart */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Financial Sector Growth</h3>
            <p className="text-sm text-white/40 mb-6">2016 - 2024 annual growth trajectory</p>
            <div className="h-64">
              <Line data={lineChartData} options={chartOptions} />
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white/[0.02] border border-white/5 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-white mb-1">Sector Contribution</h3>
            <p className="text-sm text-white/40 mb-6">Breakdown by financial sub-sector</p>
            <div className="h-64">
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Program Timeline */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white mb-12 text-center">Program Timeline</h2>
        <div className="relative">
          {/* Line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#10B981]/30 to-transparent hidden lg:block" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1B6B4A] to-[#10B981] flex items-center justify-center mx-auto mb-4 text-sm font-bold text-white shadow-[0_0_20px_rgba(16,185,129,0.3)] relative z-10">
                  {item.year}
                </div>
                <h3 className="text-base font-semibold text-white mb-1">{item.title}</h3>
                <p className="text-sm text-white/40">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Key Initiatives */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-3xl font-bold text-white mb-3 text-center">Key Initiatives</h2>
        <p className="text-white/50 text-center mb-12 max-w-xl mx-auto">
          Active programs driving the financial sector transformation forward.
        </p>
        <div className="grid sm:grid-cols-2 gap-6">
          {initiatives.map((init, i) => (
            <motion.div
              key={init.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 flex items-start gap-4 hover:bg-white/[0.05] hover:border-white/10 transition-all"
            >
              <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-white">{init.title}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] text-xs font-medium">
                    Active
                  </span>
                </div>
                <p className="text-sm text-white/40 leading-relaxed">{init.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatedSection>

      {/* Data & Analytics CTA */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-gradient-to-br from-[#1B6B4A]/20 to-[#10B981]/10 border border-[#10B981]/20 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Data & Analytics
          </h2>
          <p className="text-white/60 max-w-lg mx-auto mb-8">
            Explore comprehensive data and analytics on the financial sector&apos;s
            performance, growth trends, and key indicators.
          </p>
          <GradientButton href="/progress" variant="primary" size="lg">
            Explore Data Dashboard
          </GradientButton>
        </div>
      </AnimatedSection>

      {/* Investment Opportunities */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-16">
        <div className="bg-gradient-to-br from-[#D4A853]/10 to-[#D4A853]/5 border border-[#D4A853]/20 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-6">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white mb-3">Investment Opportunities</h2>
            <p className="text-white/60">
              Discover investment opportunities in Saudi Arabia&apos;s rapidly growing financial
              sector, from fintech ventures to capital market instruments.
            </p>
          </div>
          <GradientButton href="#" variant="gold" size="lg">
            Learn More
          </GradientButton>
        </div>
      </AnimatedSection>

      {/* Reports Section */}
      <AnimatedSection className="max-w-7xl mx-auto px-6 pb-24" id="reports">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">Reports & Resources</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center hover:border-white/10 transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-[#10B981]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
              </svg>
            </div>
            <h3 className="font-semibold text-white mb-2">View Online Report</h3>
            <p className="text-sm text-white/40">Access the latest FSDP progress report online</p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 text-center hover:border-white/10 transition-all cursor-pointer"
          >
            <div className="w-12 h-12 rounded-xl bg-[#D4A853]/10 flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-[#D4A853]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
              </svg>
            </div>
            <h3 className="font-semibold text-white mb-2">Download PDF</h3>
            <p className="text-sm text-white/40">Download the comprehensive FSDP report</p>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  )
}
