import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { content } from '../content'

export function Encounter() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center py-32 md:py-40 px-6 md:px-8 overflow-hidden bg-[#FFF8F0]"
    >
      {/* 背景装飾 */}
      <div className="absolute inset-0">
        <motion.div
          style={{ y }}
          className="absolute top-1/4 right-0 w-72 h-72 bg-[#F0C4A8]/30 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
          className="absolute bottom-1/4 left-0 w-96 h-96 bg-[#E8D5C4]/40 rounded-full blur-3xl"
        />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className=""
          style={{ marginTop: '4rem', marginBottom: '5rem' }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#C4956A] mb-6 md:mb-8 block font-medium">
            {content.encounter.label}
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-[#2D2926] mb-6 tracking-wide">
            {content.encounter.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-10 md:space-y-8 text-[#5C524C] text-base md:text-lg leading-loose md:leading-relaxed"
        >
          <p>{content.encounter.intro}</p>
          <p>
            {content.encounter.gratitudeList.map((line, i) => (
              <span key={i} className={`block ${i < content.encounter.gratitudeList.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>
          <p className="text-[#2D2926] italic pt-6 md:pt-4 leading-loose">
            {content.encounter.message.map((line, i) => (
              <span key={i} className={`block ${i < content.encounter.message.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>
        </motion.div>
      </motion.div>
    </section>
  )
}
