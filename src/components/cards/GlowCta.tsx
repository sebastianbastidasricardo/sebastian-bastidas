import type { ComponentPropsWithoutRef, ReactNode } from 'react'

import Magnet from '@/components/reactbits/Magnet'
import StarBorder from '@/components/reactbits/StarBorder'
import { useLiteMotion } from '@/hooks/use-lite-motion'
import { cn } from '@/lib/utils'

/**
 * CTA principal: una estrella cian con estela ámbar recorre el borde (StarBorder)
 * y el botón se acerca al cursor (Magnet). En táctil se desactiva el imán.
 */
export function GlowCta({
  children,
  className,
  tint = 'glass',
  ...rest
}: { children: ReactNode; tint?: 'glass' | 'cyan' } & Omit<ComponentPropsWithoutRef<'button'>, 'color'>) {
  const lite = useLiteMotion()
  return (
    <Magnet padding={70} magnetStrength={4} maxOffset={10} disabled={lite} wrapperClassName="shrink-0">
      <StarBorder
        as="button"
        color="#22D3EE"
        trailColor="#F59E0B"
        stars={2}
        duration={5}
        thickness={1.25}
        trailLength={0.45}
        glow={0.85}
        radius={28}
        hover="lap"
        backgroundColor={tint === 'cyan' ? 'rgba(8,145,178,0.16)' : 'rgba(255,255,255,0.06)'}
        textColor="#FFFFFF"
        borderColor="rgba(255,255,255,0.16)"
        className={cn(
          'group h-14 px-7 text-[17px] font-normal shadow-[-14px_0_30px_-12px_rgba(8,145,178,0.55),14px_4px_30px_-10px_rgba(245,158,11,0.5)] backdrop-blur-md',
          className,
        )}
        {...rest}
      >
        {children}
      </StarBorder>
    </Magnet>
  )
}
