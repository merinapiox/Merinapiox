import { LazyMotion, MotionConfig, domMax } from 'framer-motion'
import { BeforeAfter } from './components/BeforeAfter'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Process } from './components/Process'
import { QuoteCTA } from './components/QuoteCTA'
import { Services } from './components/Services'

export default function App() {
  return (
    // LazyMotion + `m`: solo cargamos las features de animación que usamos.
    // reducedMotion="user": respeta prefers-reduced-motion en todas las animaciones.
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <div className="grain" aria-hidden />
        <Nav />
        <main>
          <Hero />
          <BeforeAfter />
          <Services />
          <Process />
          <QuoteCTA />
        </main>
        <Footer />
      </MotionConfig>
    </LazyMotion>
  )
}
