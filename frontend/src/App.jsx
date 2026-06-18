import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import ProductShowcase from './components/ProductShowcase'
import Process from './components/Process'
import WhyChooseUs from './components/WhyChooseUs'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <div className="min-h-screen bg-[#000926] text-white">
      <Navbar />
      <Hero />
      <Services />
      <ProductShowcase />
      <Process />
      <WhyChooseUs />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  )
}

export default App