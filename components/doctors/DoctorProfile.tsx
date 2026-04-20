'use client'

import { useState } from 'react'
import { Doctor } from '@/lib/types/database.types'
import CommentsSection from '@/components/shared/CommentsSection'
import RatingSection from '@/components/shared/RatingSection'
import AppointmentModal from '@/components/appointments/AppointmentModal'
import { Button } from '@/components/ui/Button'
import {
  Star, Clock, MapPin, Phone, Mail,
  Calendar, Award, CheckCircle, Users
} from 'lucide-react'
import styles from './DoctorProfile.module.scss'

interface DoctorProfileProps {
  doctor: Doctor & {
    profile: {
      full_name: string
      phone_number: string
      gender: string
      avatar_url: string | null
    }
  }
}

const avatarGradients = [
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  'linear-gradient(135deg, #10b981, #059669)',
]

export default function DoctorProfile({ doctor }: DoctorProfileProps) {
  const [activeTab, setActiveTab] = useState<'about' | 'comments' | 'ratings'>('about')
  const [showAppointment, setShowAppointment] = useState(false)

  const gradient = avatarGradients[
    (doctor.profile?.full_name?.charCodeAt(0) || 0) % avatarGradients.length
  ]

  const tabs = [
    { key: 'about', label: 'About' },
    { key: 'comments', label: 'Comments' },
    { key: 'ratings', label: 'Ratings' },
  ]

  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <div className={styles.heroContainer}>
          {/* Avatar */}
          <div className={styles.avatar} style={{ background: gradient }}>
            {doctor.profile?.full_name?.charAt(0).toUpperCase() || 'D'}
          </div>

          {/* Info */}
          <div className={styles.heroInfo}>
            <div className={styles.nameBadge}>
              <h1>Dr. {doctor.profile?.full_name}</h1>
              {doctor.is_available && (
                <span className={styles.availableBadge}>
                  <CheckCircle size={14} />
                  Available
                </span>
              )}
            </div>
            <p className={styles.specialty}>{doctor.specialty}</p>
            {doctor.qualification && (
              <p className={styles.qualification}>
                <Award size={16} />
                {doctor.qualification}
              </p>
            )}

            {/* Quick Stats */}
            <div className={styles.quickStats}>
              <div className={styles.stat}>
                <Star size={18} color="#f59e0b" fill="#f59e0b" />
                <span>{(doctor.rating || 0).toFixed(1)} Rating</span>
              </div>
              <div className={styles.stat}>
                <Clock size={18} color="#2563eb" />
                <span>{doctor.experience_years || 0} Yrs Experience</span>
              </div>
              <div className={styles.stat}>
                <Users size={18} color="#7c3aed" />
                <span>1000+ Patients</span>
              </div>
            </div>
          </div>

          {/* Book Button */}
          <div className={styles.heroAction}>
            <div className={styles.feeCard}>
              <p className={styles.feeLabel}>Consultation Fee</p>
              <p className={styles.feeAmount}>৳{doctor.consultation_fee || 500}</p>
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => setShowAppointment(true)}
                icon={<Calendar size={18} />}
              >
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.contentContainer}>
          {/* Left Column */}
          <div className={styles.left}>
            {/* Contact Card */}
            <div className={styles.contactCard}>
              <h3>Contact Info</h3>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon} style={{ background: '#dbeafe' }}>
                  <Phone size={18} color="#2563eb" />
                </div>
                <div>
                  <small>Phone</small>
                  <p>{doctor.profile?.phone_number || 'Not provided'}</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon} style={{ background: '#dcfce7' }}>
                  <MapPin size={18} color="#16a34a" />
                </div>
                <div>
                  <small>Location</small>
                  <p>Dhaka, Bangladesh</p>
                </div>
              </div>
            </div>

            {/* Specializations */}
            <div className={styles.specsCard}>
              <h3>Specializations</h3>
              <div className={styles.specTags}>
                {[doctor.specialty, 'General Medicine', 'Consultation'].map((s, i) => (
                  <span key={i} className={styles.specTag}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.right}>
            {/* Tabs */}
            <div className={styles.tabs}>
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  className={`${styles.tab} ${activeTab === tab.key ? styles.tabActive : ''}`}
                  onClick={() => setActiveTab(tab.key as any)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className={styles.tabContent}>
              {activeTab === 'about' && (
                <div className={styles.aboutContent}>
                  <h3>About Dr. {doctor.profile?.full_name}</h3>
                  <p>
                    Dr. {doctor.profile?.full_name} is a highly experienced{' '}
                    {doctor.specialty} specialist with over {doctor.experience_years || 0} years
                    of practice. Dedicated to providing the best patient care
                    with advanced medical techniques and compassionate service.
                  </p>
                  <div className={styles.statsGrid}>
                    {[
                      { label: 'Experience', value: `${doctor.experience_years || 0}+ Years` },
                      { label: 'Patients', value: '1000+' },
                      { label: 'Rating', value: `${(doctor.rating || 0).toFixed(1)}/5` },
                      { label: 'Reviews', value: '100+' },
                    ].map((s, i) => (
                      <div key={i} className={styles.statsCard}>
                        <h4>{s.value}</h4>
                        <p>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'comments' && (
                <CommentsSection doctorId={doctor.id} />
              )}

              {activeTab === 'ratings' && (
                <RatingSection doctorId={doctor.id} />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Appointment Modal */}
      {showAppointment && (
        <AppointmentModal
          doctor={doctor}
          onClose={() => setShowAppointment(false)}
        />
      )}
    </main>
  )
}