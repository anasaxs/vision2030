import AnimatedSection from '@/components/ui/AnimatedSection'
import ReportsGrid from '@/components/reports/ReportsGrid'

export const metadata = {
  title: 'Reports & Publications | Vision 2030',
  description:
    'Access official Vision 2030 reports, sector analyses, data briefs, and media resources.',
}

export default function ReportsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-[#D4A853]/5 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full text-xs font-medium bg-[#D4A853]/10 text-[#D4A853] border border-[#D4A853]/20 tracking-wider uppercase">
              Knowledge Hub
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
              Reports &amp; Publications
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
              Dive into comprehensive reports, sector analyses, and data-driven insights tracking
              the progress of Saudi Arabia&apos;s ambitious national transformation.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Reports Content */}
      <section className="px-6 pb-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <ReportsGrid />
        </div>
      </section>
    </div>
  )
}
