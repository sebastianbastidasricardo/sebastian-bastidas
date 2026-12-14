import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/lib/utils'

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full bg-white font-medium text-carbon transition-[background-color,transform] duration-300 hover:bg-zinc-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white/60'

/** Botón blanco liso: la acción que más importa en su sección. */
export function SolidPill({ className, ...rest }: ComponentPropsWithoutRef<'button'>) {
  return <button type="button" className={cn(base, 'h-14 px-7 text-[17px]', className)} {...rest} />
}

export function SolidPillLink({ className, ...rest }: ComponentPropsWithoutRef<'a'>) {
  return <a className={cn(base, 'h-11 px-5 text-[15px]', className)} {...rest} />
}
