'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Stats.module.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: 18,  suffix: '+',  label: 'Years of Excellence' },
  { value: 50,  suffix: 'k+', label: 'Happy Families' },
  { value: 6,   suffix: '',   label: 'Sub-Projects' },
  { value: 2,   suffix: '',   label: 'Prime Locations' },
]

export default function Stats() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const counters = document.querySelectorAll('[data-count]')

      counters.forEach((counter) => {
        const target = Number(counter.getAttribute('data-count'))
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 70%',
          once: true,
          onEnter: () => {
            gsap.fromTo({ val: 0 }, { val: target }, {
              duration: 2,
              ease: 'power2.out',
              onUpdate: function () {
                counter.textContent = Math.round(this.targets()[0].val).toString()
              }
            })
          }
        })
      })

      gsap.fromTo('.statItem',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1,
          stagger: 0.12,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className={styles.stats}>
      <div className={styles.inner}>
        {stats.map((s, i) => (
          <div key={i} className={`${styles.stat} statItem`}>
            <div className={styles.value}>
              <span data-count={s.value}>0</span>
              <span className={styles.suffix}>{s.suffix}</span>
            </div>
            <p className={styles.label}>{s.label}</p>
          </div>
        ))}
      </div>

      <div className={styles.strip}>
        <p className={styles.stripText}>
          Backed by Vision Group — Pakistan&apos;s most trusted name in real estate development.
        </p>
      </div>
    </section>
  )
}
