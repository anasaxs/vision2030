'use client'

import AnimatedSection from '@/components/ui/AnimatedSection'
import CountUpNumber from '@/components/ui/CountUpNumber'

const stats = [
  {
    value: 87,
    suffix: '%',
    label: 'Initiative Completion',
    change: '+12% YoY',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: '#10B981',
  },
  {
    value: 1.2,
    suffix: 'M+',
    label: 'Jobs Created',
    change: '+280K new',
    decimals: 1,
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: '#1B6B4A',
  },
  {
    value: 150,
    suffix: '+',
    label: 'Programs Launched',
    change: '32 new in 2024',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    color: '#D4A853',
  },
  {
    value: 100,
    prefix: '$',
    suffix: 'B',
    label: 'Investment Attracted',
    change: 'Record high',
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: '#10B981',
  },
]

export default function StatsSection() {
  return (
    <section className="relative py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <AnimatedSection className="text-center mb-16">
          <span className="text-[#D4A853] text-sm font-semibold tracking-widest uppercase">
            Vision 2030 Progress
          </span>
          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
            Measurable Impact,{' '}
            <span className="bg-gradient-to-r from-[#10B981] to-[#1B6B4A] bg-clip-text text-transparent">
              Real Results
            </span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <AnimatedSection key={stat.label} delay={index * 0.1}>
              <div className="group relative rounded-2xl border border-gray-border bg-white/[0.02] backdrop-blur-sm p-8 hover:border-white/10 transition-all duration-300 hover:bg-white/[0.04]">
                {/* Glow effect */}
                <div
                  className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"
                  style={{ backgroundColor: `${stat.color}10` }}
                />

                <div className="relative">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                    style={{
                      backgroundColor: `${stat.color}15`,
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </div>

                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                    <CountUpNumber
                      end={stat.value}
                      suffix={stat.suffix}
                      prefix={stat.prefix || ''}
                      decimals={stat.decimals || 0}
                    />
                  </div>

                  <p className="text-white/50 text-sm mb-3">{stat.label}</p>

                  <div className="flex items-center gap-1.5">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke={stat.color}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    <span
                      className="text-xs font-medium"
                      style={{ color: stat.color }}
                    >
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
