import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Education from './components/Education'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Certifications from './components/Certifications'
import Patent from './components/Patent'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PDFViewer from './components/PDFViewer'

export default function App() {
  const [activeDocument, setActiveDocument] = useState(null)

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#EFF0E7] text-[#252720]">
        <Navbar />
        <main>
          <Hero onViewDocument={setActiveDocument} />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Experience onViewDocument={setActiveDocument} />
          <Certifications onViewDocument={setActiveDocument} />
          <Patent />
          <Contact />
        </main>
        <Footer />
        <PDFViewer doc={activeDocument} onClose={() => setActiveDocument(null)} />
      </div>
    </MotionConfig>
  )
}
