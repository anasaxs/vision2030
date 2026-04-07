import AnimatedSection from '@/components/ui/AnimatedSection'
import InitiativesGrid from '@/components/initiatives/InitiativesGrid'

export const metadata = {
  title: 'Transformative Initiatives | Vision 2030',
  description:
    'Explore the major initiatives driving Saudi Arabia\'s Vision 2030 transformation — from NEOM to the Green Saudi Initiative.',
}

export default function InitiativesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 bg-black">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1B6B4A]/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-full text-xs font-medium bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20 tracking-wider uppercase">
              Shaping the Future
            </span>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
              Transformative Initiatives
            </h1>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <p className="text-lg md:text-xl text-white/50 max-w-3xl mx-auto leading-relaxed">
              From megacities in the desert to green energy revolutions, explore the bold
              initiatives that are reshaping the Kingdom and defining its future on the global
              stage.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Initiatives Content */}
      <section className="px-6 pb-24 bg-black">
        <div className="max-w-7xl mx-auto">
          <InitiativesGrid />
        </div>
      </section>
    </div>
  )
}
