import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import Hero from '@/components/sections/Hero'
import TrustedBy from '@/components/sections/TrustedBy'
import WhyAddit from '@/components/sections/WhyAddit'
import TalentSolutions from '@/components/sections/TalentSolutions'
import Metrics from '@/components/sections/Metrics'
import Industries from '@/components/sections/Industries'
import Process from '@/components/sections/Process'
import Testimonials from '@/components/sections/Testimonials'
import FAQ from '@/components/sections/FAQ'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <WhyAddit />
        <TalentSolutions />
        <Metrics />
        <Industries />
        <Process />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
