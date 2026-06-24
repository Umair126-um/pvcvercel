'use client'
import { useRef } from 'react'
import styles from './Marquee.module.css'

const items = [
  'Luxury Living', 'Grand Jamia Mosque', 'Championship Golf',
  'Lake View Promenade', 'Lahore', 'Islamabad', 'Vision Group',
  'World-Class Amenities', 'Premium Plots', 'Gated Community',
]

export default function Marquee() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.track}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.dot}>◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
