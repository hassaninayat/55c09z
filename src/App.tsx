import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom"
import { useEffect } from "react"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Container from "@/components/layout/Container"

import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import ServicesSection from "@/components/sections/ServicesSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import ContactSection from "@/components/sections/ContactSection"
import FAQsSection from "@/components/sections/FAQsSection"
import BookingSection from "@/components/sections/BookingSection"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" })
  }, [pathname])
  return null
}

function HomePage() {
  return (
    <main className="flex flex-col w-full min-h-[100dvh] bg-gradient-to-b from-slate-900 via-blue-950 to-blue-900 text-white dark:text-white">
      <HeroSection />
      <Container>
        <AboutSection />
        <ServicesSection />
      </Container>
      <div className="relative overflow-x-hidden z-10">
        <TestimonialsSection />
      </div>
      <Container>
        <FAQsSection />
        <BookingSection />
        <ContactSection />
      </Container>
    </main>
  )
}

function AppLayout() {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full bg-gradient-to-b from-slate-900 via-blue-950 to-blue-900 selection:bg-blue-700 selection:text-white transition-colors duration-500">
      <Header />
      <ScrollToTop />
      <div className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  )
}

export default App