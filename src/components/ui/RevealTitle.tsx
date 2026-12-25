import { motion } from 'motion/react'
import { easeOut } from '@/lib/easing'

interface Props {
  text: string
  as?: 'h2' | 'h3'
  id?: string
}

/** Título que sube desde su propia línea al entrar en pantalla. */
export function RevealTitle({ text, as: Tag = 'h2', id }: Props) {
  return (
    // `key`: al cambiar de idioma el título se anima de nuevo
    <Tag key={text} id={id} className="title-lg -mb-[.16em] overflow-hidden pb-[.16em]">
      <motion.span className="block" initial={{ y: '110%' }} whileInView={{ y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, ease: easeOut }}>
        {text}
      </motion.span>
    </Tag>
  )
}
