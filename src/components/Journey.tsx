import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { content } from '../content'

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section ref={containerRef} className="relative py-32 md:py-40 px-6 md:px-8 overflow-hidden bg-[#FDFBF7]">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center"
        style={{ marginTop: '4rem', marginBottom: '5rem' }}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-[#C4956A] mb-6 md:mb-8 block font-medium">
          {content.journey.label}
        </span>
        <h2 className="text-4xl md:text-6xl font-light text-[#2D2926] tracking-wide">
          {content.journey.title}
        </h2>
      </motion.div>

      {/* Timeline - PC only */}
      <div className="relative max-w-4xl mx-auto">
        {/* Progress line - hidden on mobile */}
        <div className="hidden md:block absolute md:left-1/2 top-0 bottom-0 w-0.5 bg-[#E8E0D8]">
          <motion.div
            style={{ height: lineHeight }}
            className="w-full bg-gradient-to-b from-[#C4956A] to-[#E8976B]"
          />
        </div>

        {/* Journey items */}
        <div className="space-y-12 md:space-y-28">
          {content.journey.items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true, margin: '-50px' }}
              className={`relative flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline dot - hidden on mobile */}
              <div className="hidden md:block absolute md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#C4956A] rounded-full z-10 shadow-lg shadow-[#C4956A]/20" />

              {/* Content card */}
              <div
                className={`w-full md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'
                }`}
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white border border-[#E8E0D8] rounded-2xl p-6 md:p-8 md:py-10 shadow-sm"
                >
                  {/* Step indicator - mobile shows inline badge */}
                  <div className={`flex items-center gap-4 mb-5 md:mb-6 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#FFF8F0] text-[#C4956A] text-xl md:text-2xl font-light border border-[#E8E0D8]">
                      {item.step}
                    </span>
                    <h3 className="text-lg md:text-2xl font-medium text-[#2D2926]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm md:text-base text-[#8B8178] leading-relaxed pl-14 md:pl-0">{item.description}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
