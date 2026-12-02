import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import PrivacyPolicy from './components/PrivacyPolicy'
import WhatsAppFloat from './components/WhatsAppFloat'
import Hero from './sections/Hero'
import About from './sections/About'
import Specialties from './sections/Specialties'
import Treatments from './sections/Treatments'
import Professionals from './sections/Professionals'
import Gallery from './sections/Gallery'
import FAQ from './sections/FAQ'
import Contact from './sections/Contact'

export default function App() {
  const [interest, setInterest] = useState('')
  const [privacyOpen, setPrivacyOpen] = useState(false)

  return (
    <>
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-[80] -translate-y-24 rounded-full bg-graphite px-5 py-3 text-sm text-ivory transition-transform focus:translate-y-0"
      >
        Pular para o conteúdo
      </a>

      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Specialties />
        <Treatments onSelect={setInterest} />
        <Professionals />
        <Gallery />
        <FAQ />
        <Contact interest={interest} />
      </main>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyPolicy open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      <WhatsAppFloat />
    </>
  )
}
