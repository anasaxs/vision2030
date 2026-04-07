'use client'

import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import GradientButton from '@/components/ui/GradientButton'

const leadership = [
  {
    name: 'King Salman bin Abdulaziz',
    title: 'Custodian of the Two Holy Mosques',
    role: 'Under his wise leadership, Vision 2030 was conceived as a comprehensive roadmap for national transformation.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/0/03/Salman_of_Saudi_Arabia_-_2020_%2849563590728%29_%28cropped%29.jpg',
  },
  {
    name: 'Crown Prince Mohammed bin Salman',
    title: 'Prime Minister & Chairman of CEDA',
    role: 'The architect and driving force behind Vision 2030, leading the Council of Economic and Development Affairs.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/e/e3/Mohammad_bin_Salman_October_2019_%28cropped%29.jpg',
  },
]

const values = [
  {
    title: 'Ambition',
    description: 'Setting bold targets and pursuing them relentlessly with strategic planning and decisive action.',
    icon: '◆',
    color: '#10B981',
  },
  {
    title: 'Transparency',
    description: 'Open governance, measurable KPIs, and regular public reporting on progress and challenges.',
    icon: '🟡',
    color: '#D4A574',
  },
  {
    title: 'Innovation',
    description: 'Embracing technology, creative solutions, and new models of economic and social development.',
    icon: '🟢',
    color: '#10B981',
  },
  {
    title: 'Inclusivity',
    description: 'Empowering all citizens — men and women, youth and seniors — to participate in and benefit from transformation.',
    icon: '⚜️',
    color: '#D4A574',
  },
  {
    title: 'Sustainability',
    description: 'Building for the long term with environmental stewardship, renewable energy, and responsible growth.',
    icon: '♻️',
    color: '#10B981',
  },
  {
    title: 'Excellence',
    description: 'Striving for world-class standards in every sector, institution, and service delivered to citizens.',
    icon: '★',
    color: '#D4A574',
  },
]

const milestoneYears = [
  { year: '2016', event: 'Vision 2030 announced' },
  { year: '2017', event: '13 Vision Realization Programs established' },
  { year: '2018', event: 'Major social reforms and entertainment sector launch' },
  { year: '2019', event: 'Tourism visa program and Aramco IPO' },
  { year: '2020', event: 'G20 Presidency in Riyadh' },
  { year: '2021', event: 'Green Saudi Initiative and Shareek Program' },
  { year: '2022', event: 'NEOM and mega-project acceleration' },
  { year: '2023', event: 'Record FDI and non-oil GDP growth' },
  { year: '2024', event: '87% initiative completion rate' },
]

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-40 pb-24 overflow-hidden bg-black">
        <div className="relative max-w-7xl mx-auto px-6">
          <AnimatedSection className="max-w-3xl">
            <span className="text-royal-green text-sm font-semibold tracking-widest uppercase">
              About Vision 2030
            </span>
            <h1 className="mt-4 text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.05]">
              A Nation&apos;s Bold
              <br />
              <span className="bg-gold bg-clip-text text-transparent">
                Transformation
              </span>
            </h1>
            <p className="mt-6 text-xl text-white/70 leading-relaxed max-w-2xl">
              Vision 2030 is Saudi Arabia&apos;s strategic framework to reduce
              dependence on oil, diversify the economy, and develop public
              service sectors such as health, education, infrastructure,
              recreation, and tourism.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection direction="left">
              <span className="text-gold text-sm font-semibold tracking-widest uppercase">
                Our Mission
              </span>
              <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
                Building a Prosperous
                <br />
                Future for All
              </h2>
              <p className="mt-6 text-white leading-relaxed">
                Vision 2030 is built around three primary themes: a vibrant
                society with fulfilling lives, a thriving economy that provides
                opportunity for all, and an ambitious nation that is effectively
                governed and responsibly enabled.
              </p>
              <p className="mt-4 text-white leading-relaxed">
                The Kingdom possesses strong investment capabilities, a unique
                strategic location connecting three continents, and is home to
                the Two Holy Mosques — the most sacred sites in Islam. These
                strengths form the foundations of our vision.
              </p>
              <div className="mt-8">
                <GradientButton href="/vision" variant="primary">
                  Explore Our Vision
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </GradientButton>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-royal-green/20 to-gold/20 rounded-3xl blur-xl" />
                <div className="relative rounded-3xl overflow-hidden border border-white/10">
                  <div
                    className="h-[400px] bg-cover bg-center"
                    style={{
                      backgroundImage:
                        'url(https://images.unsplash.com/photo-1466442929976-97f336a657be?w=800&q=80)',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628]/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
                      <p className="text-white/70 text-sm italic leading-relaxed">
                        &ldquo;We are determined to build a thriving country in which
                        all citizens can fulfill their dreams, hopes, and
                        ambitions.&rdquo;
                      </p>
                      <p className="mt-3 text-gold text-sm font-semibold">
                        — Vision 2030 Framework
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-royal-green text-sm font-semibold tracking-widest uppercase">
              Leadership
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              Guided by Visionary
              <br />
              <span className="bg-gradient-to-r from-royal-green to-royal-green bg-clip-text text-transparent">
                Leadership
              </span>
            </h2>
          </AnimatedSection>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
            {leadership.map((leader, index) => (
              <AnimatedSection
                key={leader.name}
                delay={index * 0.15}
                className="h-full min-h-0"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex h-full min-h-0 flex-col items-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] px-8 pb-10 pt-11 text-center shadow-[0_28px_90px_-40px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/5 transition-[border-color,box-shadow] duration-300 hover:border-gold/20 hover:shadow-[0_36px_100px_-36px_rgba(212,165,115,0.08)]"
                >
                  <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
                  <div className="relative mb-8">
                    <div className="absolute -inset-2 rounded-full bg-gradient-to-br from-gold/25 via-royal-green/20 to-gold/15 opacity-90 blur-md transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="relative rounded-full bg-gradient-to-br from-gold/55 via-white/15 to-royal-green/45 p-[3px] shadow-[0_12px_40px_-12px_rgba(3,149,105,0.35)]">
                      <div className="overflow-hidden rounded-full bg-[#070b12]">
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="aspect-square h-44 w-44 object-cover object-top"
                        />
                      </div>
                    </div>
                  </div>

                  <h3 className="max-w-sm text-xl font-semibold leading-snug tracking-wide text-white md:text-[1.35rem]">
                    {leader.name}
                  </h3>
                  <p className="mt-3 max-w-sm text-[11px] font-semibold uppercase leading-relaxed tracking-[0.22em] text-gold/90">
                    {leader.title}
                  </p>
                  <div
                    className="my-6 h-px w-14 shrink-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    aria-hidden
                  />
                  <p className="max-w-sm flex-1 text-sm leading-relaxed text-white/65">
                    {leader.role}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Core Values
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              Principles That Guide Us
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-gray-border bg-white/[0.02] p-8 h-full hover:border-gray-border hover:shadow-lg hover:shadow-gray-border/20 transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5 border border-gray-border bg-white/[0.02]"
                    style={{
                      backgroundColor: `${value.color}15`,
                      color: value.color,
                    }}
                  >
                    {value.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-white text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <span className="text-royal-green text-sm font-semibold tracking-widest uppercase">
              Our Journey
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight">
              Year by Year
            </h2>
          </AnimatedSection>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-royal-green/50 via-white/10 to-gold/50" />

            <div className="space-y-8">
              {milestoneYears.map((item, index) => (
                <AnimatedSection key={item.year} delay={index * 0.05}>
                  <div className={`relative flex items-center gap-6 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    <div className={`flex-1 ml-16 md:ml-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                      <div className="inline-block rounded-xl bg-white/[0.03] border border-white/5 px-5 py-3 hover:border-white/10 transition-colors">
                        <span className="text-royal-green font-bold text-lg">
                          {item.year}
                        </span>
                        <span className="text-gray-text text-sm ml-3">
                          {item.event}
                        </span>
                      </div>
                    </div>
                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2">
                      <div className="w-3 h-3 rounded-full bg-royal-green border-4 border-[#0A1628]" />
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              Be Part of the{' '}
              <span className="bg-royal-green bg-clip-text text-transparent">
                Transformation
              </span>
            </h2>
            <p className="mt-6 text-white/50 text-lg max-w-2xl mx-auto">
              Discover how Vision 2030 is creating opportunities for citizens,
              investors, and partners worldwide.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <GradientButton href="/progress" variant="primary" size="lg">
                View Progress Dashboard
              </GradientButton>
              <GradientButton href="/contact" variant="outline" size="lg">
                Get in Touch
              </GradientButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  )
}