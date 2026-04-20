'use client'

import { Calendar, Video, FileText, Bell, Shield, Clock, MapPin, CreditCard } from 'lucide-react'
import styles from './FeaturesSection.module.scss'

const features = [
  { icon: Calendar, title: 'Easy Booking', desc: 'Book appointments with just a few clicks.', bg: '#eff6ff', color: '#2563eb' },
  { icon: Video, title: 'Video Consultation', desc: 'Connect with doctors through video calls.', bg: '#f5f3ff', color: '#7c3aed' },
  { icon: FileText, title: 'Digital Records', desc: 'Access medical records digitally anytime.', bg: '#f0fdf4', color: '#16a34a' },
  { icon: Bell, title: 'Smart Reminders', desc: 'Get timely reminders for appointments.', bg: '#fff7ed', color: '#ea580c' },
  { icon: Shield, title: 'Verified Doctors', desc: 'All doctors verified with credentials.', bg: '#f0fdfa', color: '#0d9488' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer support.', bg: '#fef2f2', color: '#dc2626' },
  { icon: MapPin, title: 'Nearby Doctors', desc: 'Find doctors near your location.', bg: '#eef2ff', color: '#4f46e5' },
  { icon: CreditCard, title: 'Secure Payments', desc: 'Bank-grade security for transactions.', bg: '#fdf2f8', color: '#db2777' },
]

export default function FeaturesSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>Features</span>
          <h2>Everything You Need for <span>Healthcare</span></h2>
          <p>Comprehensive healthcare solutions for a smooth medical journey.</p>
        </div>

        <div className={styles.grid}>
          {features.map((f, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.iconBox} style={{ background: f.bg }}>
                <f.icon size={28} color={f.color} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}