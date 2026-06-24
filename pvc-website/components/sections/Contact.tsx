'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Contact.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [form, setForm] = useState({ name: '', phone: '', city: 'Lahore', message: '' })
  const [sent, setSent] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.contactReveal',
        { y: 50, opacity: 0 },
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Replace with your actual form endpoint
    setSent(true)
  }

  return (
    <section ref={sectionRef} className={styles.contact} id="contact">
      <div className={styles.grid}>
        <div className={styles.left}>
          <p className={`${styles.eyebrow} contactReveal`}>Get in Touch</p>
          <h2 className={`${styles.heading} contactReveal`}>
            Begin your<br /><em>journey.</em>
          </h2>
          <p className={`${styles.sub} contactReveal`}>
            Our investment advisors are ready to guide you through every step — from plot selection to possession.
          </p>
          <div className={`${styles.info} contactReveal`}>
            <div className={styles.infoItem}>
              <span>Phone</span>
              <a href="tel:+924235880000">+92 42 3588 0000</a>
            </div>
            <div className={styles.infoItem}>
              <span>Email</span>
              <a href="mailto:info@parkviewcity.com.pk">info@parkviewcity.com.pk</a>
            </div>
          </div>
        </div>

        <div className={`${styles.formWrap} contactReveal`}>
          {sent ? (
            <div className={styles.thanks}>
              <p className={styles.thanksIcon}>✓</p>
              <h3>Thank you, {form.name}.</h3>
              <p>Our team will be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label>Full Name</label>
                <input
                  type="text" required placeholder="Ahmed Khan"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
              </div>
              <div className={styles.field}>
                <label>Phone Number</label>
                <input
                  type="tel" required placeholder="+92 300 000 0000"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
              </div>
              <div className={styles.field}>
                <label>Preferred City</label>
                <select value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}>
                  <option>Lahore</option>
                  <option>Islamabad</option>
                  <option>Both</option>
                </select>
              </div>
              <div className={styles.field}>
                <label>Message (optional)</label>
                <textarea
                  rows={3} placeholder="Tell us what you're looking for..."
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <button type="submit" className={styles.submit}>
                Request a Callback
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/>
                  <polyline points="12 5 19 12 12 19"/>
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
