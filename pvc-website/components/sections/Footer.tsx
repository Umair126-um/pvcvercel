import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <span className={styles.logoMark}>PVC</span>
          <p className={styles.tagline}>Live Above the Ordinary</p>
        </div>
        <nav className={styles.nav}>
          <div className={styles.navCol}>
            <p className={styles.navHead}>Communities</p>
            <a href="#cities">Lahore</a>
            <a href="#cities">Islamabad</a>
          </div>
          <div className={styles.navCol}>
            <p className={styles.navHead}>Explore</p>
            <a href="#amenities">Amenities</a>
            <a href="#about">About Us</a>
            <a href="#contact">Contact</a>
          </div>
          <div className={styles.navCol}>
            <p className={styles.navHead}>Legal</p>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
          </div>
        </nav>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} Park View City — Vision Group. All rights reserved.</p>
        <p className={styles.credit}>Lahore &bull; Islamabad &bull; Pakistan</p>
      </div>

      <div className={styles.bgWord} aria-hidden="true">PVC</div>
    </footer>
  )
}
