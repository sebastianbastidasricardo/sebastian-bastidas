import { useEffect } from 'react'

import { Depth3D } from '@/components/motion/Depth3D'
import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Closing } from '@/components/sections/Closing'
import { Credentials } from '@/components/sections/Credentials'
import { Hero } from '@/components/sections/Hero'
import { Projects } from '@/components/sections/Projects'
import { Stack } from '@/components/sections/Stack'
import { useFx } from '@/hooks/use-fx'
import { trackLiveSections } from '@/lib/in-view'

export default function App() {
  const fx = useFx()
  useEffect(trackLiveSections, [])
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
      {/* Escritorio: grano de película muy tenue y quieto. En celular va solo sobre las luces (DiagonalBeams). */}
      {fx && <fx.Noise fixed opacity={0.022} size={1} fps={0} blendMode="overlay" contrast={0.5} zIndex={60} />}
    </>
  )
}
