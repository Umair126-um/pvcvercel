'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './About.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef    = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animated divider line
      gsap.fromTo(lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.4,
          ease: 'expo.out',
          transformOrigin: 'left',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          }
        }
      )

      // Stagger reveal on text blocks
      gsap.fromTo('.aboutReveal',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1,
          duration: 0.9,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.about} id="about">
      <div ref={lineRef} className={styles.topLine} />

      <div className={styles.grid}>
        <div className={styles.left}>
          <p className={`${styles.eyebrow} aboutReveal`}>About Park View City</p>
          <h2 className={`${styles.heading} aboutReveal`}>
            A city built<br />
            <em>for generations.</em>
          </h2>
        </div>

        <div className={styles.right}>
          <p className={`${styles.body} aboutReveal`}>
            Park View City is Vision Group&apos;s landmark achievement — a meticulously 
            planned residential community that redefines luxury living in Pakistan. 
            Spanning Lahore and Islamabad, it brings together world-class infrastructure, 
            spiritual spaces, leisure amenities, and breathtaking natural surroundings.
          </p>
          <p className={`${styles.body} aboutReveal`}>
            Every street, every park, every building has been conceived with a single 
            purpose: to create a place where families don&apos;t just live, but thrive — 
            across generations.
          </p>
          <a href="#cities" className={`${styles.link} aboutReveal`}>
            Explore Our Cities
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Big background text */}
      <div className={styles.bgText} aria-hidden="true">Since<br/>2006</div>
    </section>
  )
}
