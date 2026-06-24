'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Cities.module.css'

gsap.registerPlugin(ScrollTrigger)

const cities = [
  {
    name: 'Lahore',
    tag: 'The City of Gardens',
    desc: 'Spread across lush green valleys on the outskirts of Lahore, Park View City Lahore offers an unmatched blend of natural beauty and modern luxury.',
    plots: '3, 5, 7, 10 Marla · 1 & 2 Kanal',
    color: '#1a2a1a',
    accent: '#4a7a4a',
  },
  {
    name: 'Islamabad',
    tag: 'The Capital Experience',
    desc: 'Nestled in the Margalla Hills foothills, Park View City Islamabad is a sanctuary where the serenity of nature meets the energy of the capital.',
    plots: '5, 8, 10 Marla · 1 & 2 Kanal',
    color: '#1a1a2e',
    accent: '#4a4a8a',
  },
]

export default function Cities() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.cityCard',
        { y: 80, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.cities} id="cities">
      <div className={styles.header}>
        <p className={styles.eyebrow}>Our Communities</p>
        <h2 className={styles.heading}>Two cities.<br /><em>One vision.</em></h2>
      </div>

      <div className={styles.cards}>
        {cities.map((city) => (
          <div key={city.name} className={`${styles.card} cityCard`}>
            {/* Image placeholder — replace with next/image */}
            <div
              className={styles.cardImage}
              style={{ background: `radial-gradient(ellipse at 40% 60%, ${city.accent}55 0%, ${city.color} 70%)` }}
            >
              <div className={styles.cardOverlay} />
            </div>

            <div className={styles.cardBody}>
              <p className={styles.cardTag}>{city.tag}</p>
              <h3 className={styles.cardName}>{city.name}</h3>
              <p className={styles.cardDesc}>{city.desc}</p>
              <p className={styles.cardPlots}>
                <span>Available Plots</span>
                {city.plots}
              </p>
              <a href="#contact" className={styles.cardCta}>
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
