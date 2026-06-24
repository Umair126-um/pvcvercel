'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import styles from './Hero.module.css'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const headlineRef  = useRef<HTMLHeadingElement>(null)
  const subRef       = useRef<HTMLParagraphElement>(null)
  const ctaRef       = useRef<HTMLDivElement>(null)
  const overlayRef   = useRef<HTMLDivElement>(null)
  const scrollRef    = useRef<HTMLDivElement>(null)
  const videoRef     = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })

      // Curtain lift
      tl.fromTo(overlayRef.current,
        { scaleY: 1 },
        { scaleY: 0, duration: 1.4, ease: 'expo.inOut', transformOrigin: 'top' }
      )

      // Headline word-by-word
      const words = headlineRef.current?.querySelectorAll('.word')
      if (words) {
        tl.fromTo(words,
          { y: 80, opacity: 0, rotateX: -40 },
          { y: 0, opacity: 1, rotateX: 0, duration: 1, stagger: 0.08, ease: 'power4.out' },
          '-=0.6'
        )
      }

      tl.fromTo(subRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      )

      tl.fromTo(ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
        '-=0.5'
      )

      tl.fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      )

      // Subtle parallax on scroll
      gsap.to('.heroMedia', {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  // Register ScrollTrigger lazily
  useEffect(() => {
    import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
      gsap.registerPlugin(ScrollTrigger)
    })
  }, [])

  const headline = 'Live Above the Ordinary'

  return (
    <section ref={containerRef} className={styles.hero} id="hero">
      {/* Curtain overlay */}
      <div ref={overlayRef} className={styles.curtain} />

      {/* Background video / image */}
      <div className={`${styles.media} heroMedia`}>
        {/* Replace src with your GCS video or use a next/image */}
        <div className={styles.mediaPlaceholder}>
          <div className={styles.gridOverlay} />
        </div>
      </div>

      {/* Dark gradient */}
      <div className={styles.gradient} />

      {/* Content */}
      <div className={styles.content}>
        <p className={styles.eyebrow}>Vision Group &mdash; Since 2006</p>

        <h1 ref={headlineRef} className={styles.headline} aria-label={headline}>
          {headline.split(' ').map((word, i) => (
            <span key={i} className={styles.wordWrap}>
              <span className="word">{word}</span>
            </span>
          ))}
        </h1>

        <p ref={subRef} className={styles.sub}>
          Pakistan&apos;s most celebrated luxury community.<br />
          Lahore &bull; Islamabad
        </p>

        <div ref={ctaRef} className={styles.ctas}>
          <a href="#cities" className={styles.ctaPrimary}>Explore Communities</a>
          <a href="#about" className={styles.ctaSecondary}>Our Story</a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div ref={scrollRef} className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>

      {/* Corner badge */}
      <div className={styles.badge}>
        <svg viewBox="0 0 100 100" className={styles.badgeSvg}>
          <path id="badgePath" d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none"/>
          <text>
            <textPath href="#badgePath" startOffset="0%">
              PARK VIEW CITY · LAHORE · ISLAMABAD ·
            </textPath>
          </text>
        </svg>
        <span className={styles.badgeYear}>EST.<br/>2006</span>
      </div>
    </section>
  )
}
