import { Reveal } from '@/components/motion/Reveal'

/**
 * Un horizonte con la primera luz del día: cian a la izquierda, ámbar en el centro.
 * Son degradados sin desenfoque ni máscaras; solo sube una vez, cuando la sección aparece.
 */
export function Horizon() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[430px] overflow-hidden md:h-[480px]" aria-hidden="true">
      <Reveal className="horizon h-full">{null}</Reveal>
    </div>
  )
}
