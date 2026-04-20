'use client'

import Link from 'next/link'
import { Star, Clock, Check } from 'lucide-react'
import styles from './DoctorCard.module.scss'

interface DoctorCardProps {
  doctor: {
    id: string
    specialty: string
    experience_years: number
    consultation_fee: number
    rating: number
    is_available: boolean
    profile: {
      full_name: string
      gender: string
      avatar_url: string | null
    }
  }
}

const avatarGradients = [
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #ec4899, #db2777)',
  'linear-gradient(135deg, #f59e0b, #d97706)',
  'linear-gradient(135deg, #14b8a6, #0d9488)',
]

export default function DoctorCard({ doctor }: DoctorCardProps) {
  const gradient = avatarGradients[
    (doctor.profile?.full_name?.charCodeAt(0) || 0) % avatarGradients.length
  ]

  return (
    <Link href={`/doctors/${doctor.id}`} className={styles.card}>
      {/* Availability Badge */}
      <div className={`${styles.badge} ${doctor.is_available ? styles.available : styles.unavailable}`}>
        {doctor.is_available ? (
          <><Check size={12} /> Available</>
        ) : 'Unavailable'}
      </div>

      {/* Avatar */}
      <div className={styles.avatar} style={{ background: gradient }}>
        {doctor.profile?.full_name?.charAt(0).toUpperCase() || 'D'}
      </div>

      {/* Info */}
      <div className={styles.info}>
        <h3>Dr. {doctor.profile?.full_name || 'Unknown'}</h3>
        <p className={styles.specialty}>{doctor.specialty}</p>

        {/* Rating */}
        <div className={styles.rating}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              size={14}
              color={star <= Math.round(doctor.rating) ? '#f59e0b' : '#e5e7eb'}
              fill={star <= Math.round(doctor.rating) ? '#f59e0b' : 'none'}
            />
          ))}
          <span>{(doctor.rating || 0).toFixed(1)}</span>
        </div>

        {/* Details */}
        <div className={styles.details}>
          <div className={styles.detail}>
            <Clock size={14} />
            <span>{doctor.experience_years || 0} yrs exp</span>
          </div>
        </div>
      </div>

      {/* Fee + Book */}
      <div className={styles.footer}>
        <div>
          <span className={styles.fee}>৳{doctor.consultation_fee || 500}</span>
          <span className={styles.perVisit}>/visit</span>
        </div>
        <div className={styles.bookBtn}>Book Now</div>
      </div>
    </Link>
  )
}