'use client'

import { motion } from 'framer-motion'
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
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import AnimatedSection from '@/components/ui/AnimatedSection'
import CountUpNumber from '@/components/ui/CountUpNumber'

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

/* ───────────────────────── KPI data ───────────────────────── */

const kpis = [
  { label: 'Total Initiatives', value: 210, suffix: '', prefix: '', decimals: 0, color: '#10B981' },
  { label: 'Completion Rate', value: 87, suffix: '%', prefix: '', decimals: 0, color: '#D4A853' },
  { label: 'Jobs Created', value: 1.5, suffix: 'M+', prefix: '', decimals: 1, color: '#10B981' },
  { label: 'GDP Growth', value: 6.8, suffix: '%', prefix: '', decimals: 1, color: '#D4A853' },
]

/* mini sparkline SVG paths for each KPI */
const sparklines = [
  'M0 20 Q5 18 10 15 T20 12 T30 8 T40 5 T50 3',
  'M0 20 Q8 16 15 14 T25 10 T35 7 T45 4 T50 2',
  'M0 18 Q10 16 15 13 T25 11 T35 7 T50 4',
  'M0 20 Q7 17 14 14 T22 12 T32 8 T42 5 T50 3',
]

/* ─────────────────── chart shared styles ──────────────────── */

const gridColor = 'rgba(255,255,255,0.06)'
const tickColor = 'rgba(255,255,255,0.4)'

const chartFont = {
  family: 'inherit',
  size: 12,
  weight: 400 as const,
}

/* ───────────────── Progress Over Time (line) ──────────────── */

const progressLineData = {
  labels: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024'],
  datasets: [
    {
      label: 'Overall Progress %',
      data: [15, 25, 38, 48, 55, 62, 70, 78, 87],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16,185,129,0.10)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#10B981',
      pointBorderColor: '#0A1628',
      pointBorderWidth: 2,
      pointHoverRadius: 6,
    },
  ],
}

const lineOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#fffeee',
      titleColor: '#fff',
      bodyColor: '#D4A853',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: chartFont },
    },
    y: {
      min: 0,
      max: 100,
      grid: { color: gridColor },
      ticks: { color: tickColor, font: chartFont, callback: (v: string | number) => `${v}%` },
    },
  },
}

/* ───────────── Sector Performance (bar) ───────────── */

const sectorBarData = {
  labels: ['Energy', 'Mining', 'Tourism', 'Technology', 'Events'],
  datasets: [
    {
      label: 'Initiatives',
      data: [480, 320, 290, 410, 180],
      backgroundColor: ['#10B981', '#1B6B4A', '#D4A853', '#10B981', '#1B6B4A'],
      borderRadius: 6,
      barThickness: 40,
    },
  ],
}

const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1B2B44',
      titleColor: '#fff',
      bodyColor: '#D4A853',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: { color: tickColor, font: chartFont },
    },
    y: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: chartFont },
    },
  },
}

/* ──────────── Sector Distribution (area / line) ──────────── */

const distributionLabels = ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024']

const distributionData = {
  labels: distributionLabels,
  datasets: [
    {
      label: 'Energy',
      data: [20, 30, 42, 55, 60, 68, 75, 82, 90],
      borderColor: '#10B981',
      backgroundColor: 'rgba(16,185,129,0.08)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
    },
    {
      label: 'Tourism',
      data: [10, 18, 28, 35, 42, 50, 58, 66, 72],
      borderColor: '#D4A853',
      backgroundColor: 'rgba(212,168,83,0.08)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
    },
    {
      label: 'Technology',
      data: [8, 15, 22, 30, 38, 45, 52, 60, 68],
      borderColor: '#6366F1',
      backgroundColor: 'rgba(99,102,241,0.08)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
    },
  ],
}

const distributionOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1B2B44',
      titleColor: '#fff',
      bodyColor: '#D4A853',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
  scales: {
    x: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: chartFont },
    },
    y: {
      grid: { color: gridColor },
      ticks: { color: tickColor, font: chartFont },
    },
  },
}

const initiatives = [
  { name: 'NEOM Development', sector: 'Energy', progress: 85 },
  { name: 'Green Saudi Initiative', sector: 'Tourism', progress: 72 },
  { name: 'Red Sea Tourism', sector: 'Technology', progress: 68 },
]

/* ──────────── Sector Breakdown (donut) ──────────── */

const donutData = {
  labels: ['Energy', 'Tourism', 'Technology', 'Priorities'],
  datasets: [
    {
      data: [25, 25, 25, 25],
      backgroundColor: ['#10B981', '#D4A853', '#6366F1', '#1B6B4A'],
      borderColor: '#0A1628',
      borderWidth: 3,
      hoverOffset: 8,
    },
  ],
}

const donutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '65%',
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: '#1B2B44',
      titleColor: '#fff',
      bodyColor: '#D4A853',
      borderColor: 'rgba(255,255,255,0.1)',
      borderWidth: 1,
      padding: 12,
      cornerRadius: 8,
    },
  },
}

const breakdownList = [
  { name: 'Energy', pct: 25, color: '#10B981' },
  { name: 'Tourism', pct: 25, color: '#D4A853' },
  { name: 'Technology', pct: 25, color: '#6366F1' },
  { name: 'Priorities', pct: 25, color: '#1B6B4A' },
]

/* ═══════════════════════════ COMPONENT ═══════════════════════ */

export default function ProgressDashboard() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* ────────── HERO ────────── */}
      <section className="relative overflow-hidden">
        {/* decorative glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[#10B981]/10 blur-[160px]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-28 text-center">
          <AnimatedSection>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D4A853]">
              Kingdom of Saudi Arabia
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              Vision 2030 Progress
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/60">
              Tracking national transformation milestones across every sector,
              from economic diversification to quality of life.
            </p>
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-royal-green px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-royal-green/20 transition-colors hover:bg-royal-green/80"
            >
              <DownloadIcon />
              Download Report
            </motion.a>
          </AnimatedSection>
        </div>
      </section>

      {/* ────────── KPI CARDS ────────── */}
      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, i) => (
            <AnimatedSection key={kpi.label} delay={i * 0.1}>
              <div
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur transition-colors hover:border-white/10"
                style={{ borderTopColor: kpi.color, borderTopWidth: 3 }}
              >
                {/* sparkline */}
                <svg
                  viewBox="0 0 50 24"
                  className="absolute right-4 top-4 h-8 w-16 opacity-30"
                  fill="none"
                  stroke={kpi.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d={sparklines[i]} />
                </svg>

                <p className="text-xs font-medium uppercase tracking-wider text-white/40">
                  {kpi.label}
                </p>
                <p className="mt-2 text-3xl font-bold tracking-tight">
                  <CountUpNumber
                    end={kpi.value}
                    suffix={kpi.suffix}
                    prefix={kpi.prefix}
                    decimals={kpi.decimals}
                  />
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ────────── PROGRESS OVER TIME (LINE) ────────── */}
      <section className="mx-auto mt-16 max-w-7xl px-6">
        <AnimatedSection>
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8">
            <h2 className="text-xl font-semibold">Progress Over Time</h2>
            <p className="mb-6 mt-1 text-sm text-white/40">Overall completion rate 2016 &ndash; 2024</p>
            <div className="h-[340px]">
              <Line data={progressLineData} options={lineOptions as never} />
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ────────── SECTOR PERFORMANCE (BAR) ────────── */}
      <section className="mx-auto mt-12 max-w-7xl px-6">
        <AnimatedSection>
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8">
            <h2 className="text-xl font-semibold">Sector Performance</h2>
            <p className="mb-6 mt-1 text-sm text-white/40">Initiatives by sector</p>
            <div className="h-[340px]">
              <Bar data={sectorBarData} options={barOptions as never} />
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ────────── SECTOR DISTRIBUTION + INITIATIVE TABLE ────────── */}
      <section className="mx-auto mt-12 max-w-7xl px-6">
        <AnimatedSection>
          <div className="grid gap-6 lg:grid-cols-5">
            {/* chart */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8 lg:col-span-3">
              <h2 className="text-xl font-semibold">Sector Distribution</h2>
              <p className="mb-6 mt-1 text-sm text-white/40">Growth across key sectors over time</p>
              <div className="h-[300px]">
                <Line data={distributionData} options={distributionOptions as never} />
              </div>
              {/* legend */}
              <div className="mt-4 flex flex-wrap gap-5 text-xs text-white/50">
                {distributionData.datasets.map((ds) => (
                  <span key={ds.label} className="flex items-center gap-2">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: ds.borderColor }}
                    />
                    {ds.label}
                  </span>
                ))}
              </div>
            </div>

            {/* table */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8 lg:col-span-2">
              <h3 className="text-lg font-semibold">Key Initiatives</h3>
              <p className="mb-5 mt-1 text-xs text-white/40">Top projects by progress</p>

              <ul className="space-y-5">
                {initiatives.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{item.name}</span>
                      <span className="text-[#D4A853]">{item.progress}%</span>
                    </div>
                    <p className="mt-0.5 text-xs text-white/30">{item.sector}</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="h-full rounded-full bg-[#10B981]"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ────────── SECTOR BREAKDOWN (DONUT) ────────── */}
      <section className="mx-auto mt-12 max-w-7xl px-6">
        <AnimatedSection>
          <div className="grid gap-6 lg:grid-cols-5">
            {/* donut chart */}
            <div className="flex items-center justify-center rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8 lg:col-span-3">
              <div className="relative h-[300px] w-full max-w-[340px]">
                <Doughnut data={donutData} options={donutOptions as never} />
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">100%</span>
                  <span className="text-xs text-white/40">Sector Allocation</span>
                </div>
              </div>
            </div>

            {/* breakdown list */}
            <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur md:p-8 lg:col-span-2">
              <h2 className="text-xl font-semibold">Sector Breakdown</h2>
              <p className="mb-5 mt-1 text-sm text-white/40">Investment allocation by sector</p>

              <ul className="space-y-4">
                {breakdownList.map((s) => (
                  <li key={s.name} className="flex items-center gap-3">
                    <span
                      className="h-3 w-3 flex-shrink-0 rounded-sm"
                      style={{ backgroundColor: s.color }}
                    />
                    <span className="flex-1 text-sm">{s.name}</span>
                    <span className="text-sm font-semibold text-white/70">{s.pct}%</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ────────── HIGHLIGHT BANNER ────────── */}
      <section className="mx-auto mt-16 max-w-7xl px-6">
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-r from-[#1B6B4A]/60 to-[#0A1628] px-8 py-12 md:px-14">
            {/* faux cityline SVG */}
            <svg
              className="pointer-events-none absolute bottom-0 right-0 h-32 w-72 text-white/[0.04]"
              viewBox="0 0 300 120"
              fill="currentColor"
            >
              <rect x="20" y="40" width="20" height="80" />
              <rect x="50" y="20" width="16" height="100" />
              <rect x="76" y="50" width="24" height="70" />
              <rect x="110" y="10" width="18" height="110" />
              <rect x="140" y="35" width="22" height="85" />
              <rect x="172" y="55" width="14" height="65" />
              <rect x="196" y="25" width="20" height="95" />
              <rect x="226" y="45" width="26" height="75" />
              <rect x="262" y="30" width="18" height="90" />
            </svg>

            <p className="relative text-sm font-semibold uppercase tracking-wider text-[#D4A853]">
              2024 Highlight
            </p>
            <h2 className="relative mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">
              Tourism Sector Grew by{' '}
              <span className="text-[#10B981]">32%</span> in 2024
            </h2>
            <p className="relative mt-3 max-w-xl text-white/50">
              Record-breaking growth driven by mega-projects including the Red
              Sea development, NEOM, and AlUla heritage tourism.
            </p>
          </div>
        </AnimatedSection>
      </section>

      {/* ────────── BOTTOM ACTIONS ────────── */}
      <section className="mx-auto mt-16 max-w-7xl px-6 pb-24">
        <AnimatedSection>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#10B981] px-8 py-3.5 text-sm font-semibold text-[#0A1628] shadow-lg shadow-[#10B981]/20 transition-colors hover:bg-[#0fd694]"
            >
              <DownloadIcon />
              Download PDF
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-8 py-3.5 text-sm font-semibold text-white backdrop-blur transition-colors hover:border-white/20 hover:bg-white/[0.08]"
            >
              <ShareIcon />
              Share Report
            </motion.a>
          </div>
        </AnimatedSection>
      </section>
    </main>
  )
}

/* ───────────────────── Inline icons ───────────────────── */

function DownloadIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 2v9m0 0L5 8m3 3 3-3M3 13h10" />
    </svg>
  )
}

function ShareIcon() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="4" r="2" />
      <circle cx="4" cy="8" r="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 9l4 2M6 7l4-2" />
    </svg>
  )
}
