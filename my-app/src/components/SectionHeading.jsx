import { motion } from 'framer-motion'

export default function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl mb-10 md:mb-12 ${alignment}`}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#686B61] mb-2.5">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#252720]">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#686B61]">
          {description}
        </p>
      )}
    </motion.div>
  )
}
