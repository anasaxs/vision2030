'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection from '@/components/ui/AnimatedSection'
import CountUpNumber from '@/components/ui/CountUpNumber'
import GradientButton from '@/components/ui/GradientButton'

const pillars = [
  {
    title: 'A Vibrant Society',
    description: [
      'A vibrant society begins with a strong foundation. Our vision is rooted in living by Islamic values, enjoying a fulfilling life in a beautiful environment enriched by culture, entertainment, and natural landscapes.',
      'We are building a society where families thrive, supported by an empowering social and health care system. A society where citizens enjoy fulfilling social interaction, a world-class education, and meaningful community life.',
    ],
    metrics: [
      { label: 'Cultural & Entertainment Sites', value: 450, suffix: '+' },
      { label: 'UNESCO Heritage Sites Listed', value: 10, suffix: '' },
      { label: 'Households in Sports Activities', value: 40, suffix: '%' },
    ],
    image: '/images/vibrant.png',
  },
  {
    title: 'A Thriving Economy',
    description: [
      'A thriving economy provides opportunities for all by building an education system aligned with market needs, creating economic opportunities for entrepreneurs, small enterprises, and large corporations alike.',
      'We are developing investment tools to unlock strategic sectors, diversify our economy, and position Saudi Arabia as a global logistics hub connecting Asia, Europe, and Africa through our unique geographic position.',
    ],
    metrics: [
      { label: 'GDP Non-Oil Revenue', value: 100, prefix: '$', suffix: 'B+' },
      { label: 'FDI as % of GDP Target', value: 5.7, suffix: '%', decimals: 1 },
      { label: 'SME Contribution to GDP', value: 35, suffix: '%' },
    ],
    image: '/images/thriving-economy.jpg',
  },
  {
    title: 'An Ambitious Nation',
    description: [
      'An ambitious nation is effectively governed. We are committed to building a transparent, high-performing government that empowers citizens, holds itself accountable, and embraces innovation in public services.',
      'Our governance model fosters responsiveness and efficiency. Citizens are active participants in shaping their future through civic engagement, volunteerism, and a shared sense of national responsibility.',
    ],
    metrics: [
      { label: 'Government Effectiveness Index', value: 80, suffix: 'th %ile' },
      { label: 'E-Government Ranking', value: 5, prefix: 'Top ' },
      { label: 'Household Savings to Income', value: 10, suffix: '%' },
    ],
    image: '/images/ambitious.png',
  },
]

const commitments = [
  {
    stat: '7%',
    label: 'Unemployment Rate',
    detail: 'Reduced from 12% to 7%',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
      </svg>
    ),
  },
  {
    stat: '30%',
    label: 'Women in Workforce',
    detail: 'Increased participation to 30%',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
      </svg>
    ),
  },
  {
    stat: 'Top 10',
    label: 'Global Competitiveness',
    detail: 'Among the top 10 globally',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    stat: '$100B+',
    label: 'Non-Oil Revenue',
    detail: 'Annual non-oil government revenue',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
      </svg>
    ),
  },
  {
    stat: '450K',
    label: 'New Homes',
    detail: '450,000 new homes for citizens',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
      </svg>
    ),
  },
  {
    stat: '35%',
    label: 'SME Contribution',
    detail: 'SME contribution to GDP increased to 35%',
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
      </svg>
    ),
  },
]

type GovernanceTone = 'emerald' | 'gold'

type GovernanceCard =
  | {
    kind: 'image'
    title: string
    description: string
    image: string
  }
  | {
    kind: 'icon'
    title: string
    description: string
    tone: GovernanceTone
    iconPath: string
  }

const governanceToneClass: Record<
  GovernanceTone,
  { wrap: string; icon: string }
> = {
  emerald: { wrap: 'bg-emerald/10', icon: 'text-emerald' },
  gold: { wrap: 'bg-gold/10', icon: 'text-gold' },
}

const governanceItems: GovernanceCard[] = [
  {
    kind: 'icon',
    title: 'Council of Economic and Development Affairs',
    description:
      "Chaired by the Crown Prince, the Council provides strategic oversight of all economic and development policies, ensuring alignment with the Kingdom's long-term objectives and monitoring progress across all Vision programs.",
    tone: 'gold',
    iconPath: "M12 21v-8.25M15.75 21v-8.25M8.25 21v-8.25M3 9l9-6 9 6m-1.5 12V10.332A48.36 48.36 0 0 0 12 9.75c-2.551 0-5.056.2-7.5.582V21"
  },
  {
    kind: 'icon',
    title: 'Vision Realization Programs',
    description:
      'A series of operational programs translate Vision 2030 goals into actionable initiatives. Each program has defined KPIs, timelines, and dedicated leadership to ensure systematic delivery and measurable outcomes across every sector.',
    tone: 'gold',
    iconPath:
      'M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15a2.25 2.25 0 0 1 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z',
  },
  {
    kind: 'icon',
    title: 'Governance Framework',
    description:
      'A robust governance framework ensures transparency, accountability, and efficient resource allocation. Regular performance reviews, public reporting, and independent audits maintain the integrity and momentum of every transformation initiative.',
    tone: 'emerald',
    iconPath:
      'M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z',
  },
]

export default function VisionContent() {
  return (
    <div className="bg-black">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#10B981]/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4A853]/15 rounded-full blur-[128px]" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 lg:py-40">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 mb-6">
              The Kingdom&apos;s Blueprint
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight max-w-4xl">
              Our Vision for{' '}
              <span className="bg-gold bg-clip-text text-transparent">
                the Kingdom
              </span>
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="mt-6 text-lg md:text-xl text-white/70 max-w-3xl leading-relaxed">
              Vision 2030 is Saudi Arabia&apos;s bold strategic framework to reduce
              dependence on oil, diversify the national economy, and develop key
              public service sectors including health, education, infrastructure,
              recreation, and tourism. It is a roadmap for economic and social
              transformation on an unprecedented scale.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.3}>
            <div className="mt-10 flex flex-wrap gap-4">
              <GradientButton href="#pillars" variant="primary" size="lg">
                Explore the Pillars
              </GradientButton>
              <GradientButton href="#commitments" variant="outline" size="lg">
                Our Commitments
              </GradientButton>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Vision Statement Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#D4A853]">
                Our Purpose
              </span>
              <h2 className="mt-3 text-3xl md:text-4xl font-bold">
                The Vision Statement
              </h2>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.15}>
            <div className="relative max-w-4xl mx-auto">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#10B981] via-[#1B6B4A] to-[#10B981] rounded-full" />
              <div className="pl-10 md:pl-16">
                <motion.blockquote
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-serif leading-snug text-white/90 italic"
                >
                  &ldquo;Saudi Arabia&hellip;the heart of the Arab and Islamic worlds,
                  the investment powerhouse, and the hub connecting three continents.&rdquo;
                </motion.blockquote>
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-px flex-1 bg-gradient-to-r from-[#10B981]/40 to-transparent" />
                  <span className="text-sm text-white/50 uppercase tracking-wider">
                    Vision 2030
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Three Pillars Section */}
      <section id="pillars" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-20">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#10B981]">
                Foundation
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold">
                Three Pillars
              </h2>
              <p className="mt-4 text-white/60 max-w-2xl mx-auto text-lg">
                Vision 2030 is built upon three interconnected pillars that form
                the foundation of a prosperous and sustainable future.
              </p>
            </div>
          </AnimatedSection>

          <div className="space-y-32">
            {pillars.map((pillar, index) => {
              const isReversed = index % 2 !== 0
              return (
                <div key={pillar.title} className="relative">
                  <div
                    className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-20 items-center`}
                  >
                    {/* Text Content */}
                    <AnimatedSection
                      direction={isReversed ? 'right' : 'left'}
                      className="flex-1"
                    >
                      <div className="space-y-6">
                        <div className="flex items-center gap-4">
                          <span className="text-5xl font-bold text-royal-green">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <h3 className="text-3xl md:text-4xl font-bold">
                            {pillar.title}
                          </h3>
                        </div>
                        {pillar.description.map((paragraph, pIndex) => (
                          <p
                            key={pIndex}
                            className="text-lg leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}

                        {/* Metrics */}
                        <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
                          {pillar.metrics.map((metric) => (
                            <div key={metric.label}>
                              <div className="text-2xl md:text-3xl font-bold text-royal-green">
                                <CountUpNumber
                                  end={metric.value}
                                  prefix={metric.prefix || ''}
                                  suffix={metric.suffix || ''}
                                  decimals={'decimals' in metric ? metric.decimals : 0}
                                />
                              </div>
                              <p className="text-sm text-white/50 mt-1">
                                {metric.label}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </AnimatedSection>

                    {/* Image Placeholder */}
                    <AnimatedSection
                      direction={isReversed ? 'left' : 'right'}
                      delay={0.2}
                      className="flex-1 w-full"
                    >
                      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-[#1B6B4A]/30 to-[#0A1628] border border-white/5">
                        <Image
                          src={pillar.image}
                          alt={pillar.title}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/80 to-transparent" />
                      </div>
                    </AnimatedSection>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Governance Section */}
      <section className="py-24 lg:py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#D4A853]">
                Oversight & Accountability
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold">Governance</h2>
            </div>
          </AnimatedSection>

          <div className="grid gap-6 sm:gap-8 lg:grid-cols-3 lg:gap-10">
            {governanceItems.map((item, index) => (
              <AnimatedSection
                key={item.title}
                delay={index * 0.15}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] transition-all duration-300 hover:border-white/18 hover:shadow-lg hover:shadow-black/50">
                  {item.kind === 'image' ? (
                    <>
                      <div className="relative aspect-[16/10] w-full shrink-0">
                        <Image
                          src={item.image}
                          alt=""
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/55 to-[#0A1628]/25 ring-1 ring-inset ring-white/10" />
                        <div className="absolute inset-x-0 bottom-0 p-6 pt-16">
                          <h3 className="text-lg font-bold leading-snug text-white md:text-xl">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col border-t border-white/10 p-6 md:p-8">
                        <p className="text-sm leading-relaxed text-white/70 md:text-base">
                          {item.description}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-1 flex-col p-6 md:p-8">
                      <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/10 pb-6">
                        <div
                          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${governanceToneClass[item.tone].wrap} ring-1 ring-inset ring-white/10`}
                        >
                          <svg
                            className={`h-7 w-7 shrink-0 ${governanceToneClass[item.tone].icon}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d={item.iconPath}
                            />
                          </svg>
                        </div>
                        <span className="font-mono text-2xl font-bold tabular-nums leading-none text-white/20">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold leading-snug text-white md:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">
                        {item.description}
                      </p>
                    </div>
                  )}
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments Section */}
      <section id="commitments" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-sm font-semibold uppercase tracking-widest text-[#10B981]">
                Measurable Goals
              </span>
              <h2 className="mt-3 text-3xl md:text-5xl font-bold">
                Our Commitments
              </h2>
              <p className="mt-4 text-white/60 max-w-2xl mx-auto text-lg">
                Concrete, measurable targets that hold us accountable and drive
                the transformation of the Kingdom.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item, index) => (
              <AnimatedSection key={item.label} delay={index * 0.1} className="h-full min-h-0">
                <motion.div
                  whileHover={{ y: -4 }}
                  className="flex h-full min-h-0 flex-col p-8 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-[#10B981]/30 transition-all group"
                >
                  <div className="text-[#10B981]/60 group-hover:text-[#10B981] transition-colors mb-4">
                    {item.icon}
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {item.stat}
                  </div>
                  <h3 className="text-lg font-semibold text-white/90 mb-1">
                    {item.label}
                  </h3>
                  <p className="mt-auto pt-3 text-sm text-white/50">{item.detail}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.4}>
            <div className="mt-16 text-center">
              <GradientButton href="/progress" variant="gold" size="lg">
                Track Our Progress
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </GradientButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}
