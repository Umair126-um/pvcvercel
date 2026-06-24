import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import About from '@/components/sections/About'
import Cities from '@/components/sections/Cities'
import Amenities from '@/components/sections/Amenities'
import Stats from '@/components/sections/Stats'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Cities />
      <Amenities />
      <Stats />
      <Contact />
      <Footer />
    </>
  )
}
