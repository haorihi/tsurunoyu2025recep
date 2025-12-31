import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { content } from '../content'

const baseUrl = import.meta.env.BASE_URL

export function Storm() {
  const containerRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const bgOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 0.3, 0.3, 0])

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center py-32 md:py-40 px-6 md:px-8 overflow-hidden bg-[#F5EFE6]"
    >
      {/* 落ち着いた背景 */}
      <motion.div style={{ opacity: bgOpacity }} className="absolute inset-0 bg-[#E8E0D8]/30" />

      <div className="absolute inset-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[#D4C4B0]/30 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-[#C4B5A0]/30 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className=""
          style={{ marginTop: '4rem', marginBottom: '5rem' }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-[#8B8178] mb-6 md:mb-8 block font-medium">
            {content.storm.label}
          </span>
          <h2 className="text-4xl md:text-6xl font-light text-[#2D2926] mb-6 tracking-wide">
            {content.storm.title}
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="space-y-10 md:space-y-8 text-[#5C524C] text-base md:text-lg leading-loose md:leading-relaxed"
        >
          <p>{content.storm.intro}</p>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            viewport={{ once: true }}
            className="w-16 h-0.5 bg-[#C4956A]/40 mx-auto"
          />

          <p className="text-[#5C524C]">
            {content.storm.crisis.map((line, i) => (
              <span key={i} className={`block ${i < content.storm.crisis.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>

          <p>
            {content.storm.pressure.map((line, i) => (
              <span key={i} className={`block ${i < content.storm.pressure.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            viewport={{ once: true }}
            className="text-[#2D2926] italic pt-6 md:pt-4 leading-loose"
          >
            {content.storm.respect.map((line, i) => (
              <span key={i} className={`block ${i < content.storm.respect.length - 1 ? 'mb-3' : ''}`}>
                {line}
              </span>
            ))}
          </motion.p>

          {/* 社長の写真と動画 - 明るい印象を添える */}
          {content.storm.showPresidentPhoto && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              viewport={{ once: true }}
              className="pt-12 md:pt-16"
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
                {/* 写真 */}
                <div className="relative w-48 h-48 md:w-56 md:h-56">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#C4956A]/20 to-[#E8976B]/20 rounded-full blur-2xl" />
                  <img
                    src={`${baseUrl}images/president.png`}
                    alt="社長"
                    className="relative w-full h-full object-cover object-top rounded-full border-4 border-white/50 shadow-xl"
                  />
                </div>
                {/* 動画 */}
                <div className="relative w-48 md:w-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white/50">
                  <video
                    src={`${baseUrl}images/video.mp4`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
