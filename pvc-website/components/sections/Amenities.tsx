'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Amenities.module.css'

gsap.registerPlugin(ScrollTrigger)

const amenities = [
  {
    index: '01',
    name: 'Grand Jamia Mosque',
    desc: 'An architectural masterpiece designed to inspire devotion and tranquility. Spacious courtyards and intricate design foster community and reflection in an unparalleled spiritual setting.',
    color: '#0f1a0f',
    accent: '#2a4a2a',
  },
  {
    index: '02',
    name: 'Grand Commercial Hub',
    desc: 'A vibrant commercial district offering premium retail, dining, and business spaces. Designed for modern living, it brings everything residents need within effortless reach.',
    color: '#0f0f1a',
    accent: '#2a2a4a',
  },
  {
    index: '03',
    name: 'Championship Golf Course',
    desc: 'Tee off on meticulously manicured fairways where lush greens meet breathtaking panoramic views. An exclusive retreat for enthusiasts and casual players alike.',
    color: '#0f1a12',
    accent: '#1a4a20',
  },
  {
    index: '04',
    name: 'Lake View Promenade',
    desc: 'Stroll along serene lakeside pathways where calm waters and landscaped gardens offer a perfect escape. A tranquil focal point woven into the fabric of daily life.',
    color: '#0a1520',
    accent: '#1a3a5a',
  },
]

export default function Amenities() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive]  = useState(0)

  useEffect(() => {
    const panels = document.querySelectorAll('[data-amenity]')
    const ctx = gsap.context(() => {
      panels.forEach((panel) => {
        ScrollTrigger.create({
          trigger: panel,
          start: 'top 55%',
          end: 'bottom 55%',
          onEnter: () => setActive(Number(panel.getAttribute('data-amenity'))),
          onEnterBack: () => setActive(Number(panel.getAttribute('data-amenity'))),
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.amenities} id="amenities">
      <div className={styles.stickyLabel}>
        <p className={styles.eyebrow}>World-Class Amenities</p>
        <h2 className={styles.heading}>
          Everything you<br /><em>could want.</em>
        </h2>
      </div>

      <div className={styles.scrollArea}>

        {/* Left: image panels */}
        <div className={styles.imageCol}>
          {amenities.map((a, i) => (
            <div key={i} data-amenity={i} className={styles.imagePanel}
              style={{ background: `radial-gradient(ellipse at 35% 55%, ${a.accent}88 0%, ${a.color} 70%)` }}
            >
              <div className={styles.imagePanelOverlay} />
              <span className={styles.imagePanelNumber}>{a.index}</span>
            </div>
          ))}
        </div>

        {/* Right: sticky text */}
        <div className={styles.textCol}>
          <div className={styles.textInner}>
            {amenities.map((a, i) => (
              <div key={i} className={`${styles.textSlide} ${active === i ? styles.textSlideActive : ''}`}>
                <span className={styles.slideNumber}>{a.index}</span>
                <h3 className={styles.slideName}>{a.name}</h3>
                <p className={styles.slideDesc}>{a.desc}</p>
                <div className={styles.dots}>
                  {amenities.map((_, j) => (
                    <span key={j} className={`${styles.dot} ${active === j ? styles.dotActive : ''}`} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
