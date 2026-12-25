import { motion } from 'motion/react'
import { easeOut } from '@/lib/easing'

const sweep = { hidden: { clipPath: 'inset(0 100% 0 0)' }, visible: { clipPath: 'inset(0 -5% 0 0)' } }

/** Nombre del proyecto: el color de su identidad lo recorre una vez, al entrar en pantalla. */
export function ProjectTitle({ id, name, color }: { id: string; name: string; color: string }) {
  return (
    <motion.h3 id={id} className="relative w-fit pb-[.12em] text-[clamp(2rem,3.6vw,3.25rem)]" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.9 }}>
      {name}
      <motion.span aria-hidden="true" className="absolute inset-0" style={{ color }} variants={sweep} transition={{ duration: 1.2, delay: 0.25, ease: easeOut }}>
        {name}
      </motion.span>
    </motion.h3>
  )
}
