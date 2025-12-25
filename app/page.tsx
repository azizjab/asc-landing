import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Stats from '@/components/Stats'
import WhyASC from '@/components/WhyASC'
import Programs from '@/components/Programs'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <WhyASC />
      <Programs />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </main>
  )
}

