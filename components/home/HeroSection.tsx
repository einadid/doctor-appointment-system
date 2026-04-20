'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, Calendar, Shield, Clock, ArrowRight } from 'lucide-react'
import styles from './HeroSection.module.scss'

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        const gsap = (await import('gsap')).default
        gsap.from(`.${styles.badge}`, { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' })
        gsap.from(`.${styles.title}`, { y: 60, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out' })
        gsap.from(`.${styles.subtitle}`, { y: 40, opacity: 0, duration: 1, delay: 0.4, ease: 'power3.out' })
        gsap.from(`.${styles.buttons}`, { y: 30, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' })
        gsap.from(`.${styles.stats}`, { y: 30, opacity: 0, duration: 1, delay: 0.8, ease: 'power3.out' })
        gsap.from(`.${styles.imageCard}`, { x: 60, opacity: 0, duration: 1.2, delay: 0.4, ease: 'power3.out' })
      } catch (e) {
        console.log('GSAP not available')
      }
    }
    loadGSAP()
  }, [])

  return (
    <section ref={heroRef} className={styles.hero}>
      <div className={styles.bgBlob1} />
      <div className={styles.bgBlob2} />

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Trusted by 10,000+ Patients</span>
          </div>

          <h1 className={styles.title}>
            Book Your{' '}
            <span className={styles.gradientBlue}>Doctor</span>{' '}
            Appointment{' '}
            <span className={styles.gradientPurple}>Online</span>
          </h1>

          <p className={styles.subtitle}>
            Find the best doctors near you. Book appointments instantly,
            get reminders, and manage your health — all in one place.
          </p>

          <div className={styles.buttons}>
            <Link href="/doctors" className={styles.primaryBtn}>
              <Search size={20} />
              Find a Doctor
              <ArrowRight size={18} />
            </Link>
            <Link href="/auth/register" className={styles.outlineBtn}>
              <Calendar size={20} />
              Book Appointment
            </Link>
          </div>

          <div className={styles.stats}>
            <div className={styles.statItem}>
              <h3>200+</h3>
              <p>Expert Doctors</p>
            </div>
            <div className={styles.statItem}>
              <h3>10K+</h3>
              <p>Happy Patients</p>
            </div>
            <div className={styles.statItem}>
              <h3>50+</h3>
              <p>Specialties</p>
            </div>
          </div>
        </div>

        <div className={styles.imageCard}>
          <div className={styles.mainCard}>
            <div className={styles.circle1} />
            <div className={styles.circle2} />
            <div className={styles.cardContent}>
              <span className={styles.emoji}>🩺</span>
              <h3>Your Health, Our Priority</h3>
              <p>Expert care at your fingertips</p>
            </div>
          </div>

          <div className={`${styles.floatingCard} ${styles.float1}`}>
            <div className={styles.floatingIcon} style={{ background: '#dcfce7' }}>
              <Shield size={22} color="#16a34a" />
            </div>
            <div>
              <strong>Verified</strong>
              <small>All Doctors</small>
            </div>
          </div>

          <div className={`${styles.floatingCard} ${styles.float2}`}>
            <div className={styles.floatingIcon} style={{ background: '#dbeafe' }}>
              <Clock size={22} color="#2563eb" />
            </div>
            <div>
              <strong>24/7</strong>
              <small>Available</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}