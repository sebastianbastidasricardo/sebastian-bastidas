import { Depth3D } from '@/components/motion/Depth3D'
import { Navbar } from '@/components/layout/Navbar'
import Noise from '@/components/reactbits/Noise'
import { About } from '@/components/sections/About'
import { Closing } from '@/components/sections/Closing'
import { Credentials } from '@/components/sections/Credentials'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Stack } from '@/components/sections/Stack'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        {/* Escritorio: cada sección entra inclinada y se dobla al salir (scroll nativo) */}
        <Depth3D enter={false}>
          <Hero />
        </Depth3D>
        <Depth3D>
          <About />
        </Depth3D>
        <Depth3D>
          <Credentials />
        </Depth3D>
        <Depth3D>
          <Projects />
        </Depth3D>
        <Depth3D>
          <Stack />
        </Depth3D>
      </main>
      <Depth3D exit={false}>
        <Closing />
      </Depth3D>
      {/* Grano de película editorial, estático: textura sin ruido en movimiento sobre texto y tarjetas */}
      <Noise fixed opacity={0.028} size={1} fps={0} blendMode="overlay" contrast={0.5} zIndex={60} />
    </>
  )
}
