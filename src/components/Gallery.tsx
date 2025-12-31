import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { content } from '../content'

const baseUrl = import.meta.env.BASE_URL

function GalleryItem({
  item,
  index,
}: {
  item: (typeof content.gallery.items)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  })

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.3, 1])
  const rotateY = useTransform(
    scrollYProgress,
    [0, 1],
    [index % 2 === 0 ? -15 : 15, 0]
  )

  return (
    <motion.div
      ref={ref}
      style={{
        scale,
        opacity,
        rotateY,
        transformPerspective: 1000,
      }}
      className="relative"
    >
      <div className="relative rounded-2xl md:rounded-3xl overflow-hidden bg-gradient-to-br from-[#F5EFE6] to-[#E8E0D8] border border-[#E8E0D8] shadow-lg">
        {/* 実際の画像 */}
        <img
          src={`${baseUrl}images/${item.image}`}
          alt={item.title}
          className="w-full h-auto object-contain bg-white"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D2926]/70 via-transparent to-transparent" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-8">
          <h3 className="text-lg md:text-2xl font-medium text-white mb-2 md:mb-3">
            {item.title}
          </h3>
          <p className="text-white/80 text-xs md:text-sm">{item.description}</p>
        </div>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <section ref={containerRef} className="relative py-32 md:py-40 px-6 md:px-8 overflow-hidden bg-[#FFF8F0]">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#F0C4A8]/20 rounded-full blur-3xl" />
      </div>

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center relative z-10"
        style={{ marginTop: '4rem', marginBottom: '5rem' }}
      >
        <span className="text-xs uppercase tracking-[0.3em] text-[#C4956A] mb-6 md:mb-8 block font-medium">
          {content.gallery.label}
        </span>
        <h2 className="text-4xl md:text-6xl font-light text-[#2D2926] tracking-wide">
          {content.gallery.title}
        </h2>
      </motion.div>

      {/* Gallery grid */}
      <div className="relative z-10 max-w-5xl mx-auto space-y-12 md:space-y-20">
        {content.gallery.items.map((item, index) => (
          <GalleryItem key={index} item={item} index={index} />
        ))}
      </div>
    </section>
  )
}
