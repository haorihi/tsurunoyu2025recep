import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { content } from '../content'

export function Closing() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, 0])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0, 1])

  const charVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -45 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        delay: 0.3 + i * 0.05,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1] as const,
      },
    }),
  }

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center py-32 md:py-40 px-6 md:px-8 overflow-hidden bg-[#FDFBF7]"
    >
      {/* 締めくくりの背景 */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#F5EFE6] via-transparent to-transparent" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-[#E8D5C4]/40 to-transparent blur-3xl" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        <div className="" style={{ perspective: '1000px', marginTop: '4rem', marginBottom: '5rem' }}>
          <div className="text-3xl md:text-6xl lg:text-7xl font-light text-[#2D2926] mb-8 leading-relaxed md:leading-tight tracking-wide">
            {content.closing.mainMessage.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={charVariants}
                className="inline-block"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="space-y-10 md:space-y-8"
        >
          <p className="text-lg md:text-2xl text-[#5C524C] leading-loose md:leading-relaxed">
            {content.closing.offer.map((line, i) => (
              <span key={i} className={`block ${i < content.closing.offer.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>

          <p className="text-base md:text-lg text-[#8B8178] leading-loose">
            {content.closing.farewell.map((line, i) => (
              <span key={i} className={`block ${i < content.closing.farewell.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>
        </motion.div>

        {/* 装飾要素 */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16 md:mt-20"
        >
          <div className="text-5xl md:text-8xl font-extralight text-[#C4956A]/30 tracking-tight">
            {content.closing.nextYear}
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
