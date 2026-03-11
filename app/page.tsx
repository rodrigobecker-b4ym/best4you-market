import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Hero from '@/sections/Hero'
import WhatIs from '@/sections/WhatIs'
import Benefits from '@/sections/Benefits'
import HowItWorks from '@/sections/HowItWorks'
import Technology from '@/sections/Technology'
import Structure from '@/sections/Structure'
import OwnModel from '@/sections/OwnModel'
import Implementation from '@/sections/Implementation'
import Revenue from '@/sections/Revenue'
import CTA from '@/sections/CTA'
import Contact from '@/sections/Contact'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WhatIs />
        <Benefits />
        <HowItWorks />
        <Technology />
        <Structure />
        <OwnModel />
        <Implementation />
        <Revenue />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
