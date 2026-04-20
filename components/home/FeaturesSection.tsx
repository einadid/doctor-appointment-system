'use client'

import { useState } from 'react'
import { Calendar, Video, FileText, Bell, Shield, Clock, MapPin, CreditCard } from 'lucide-react'

const features = [
  { icon: Calendar, title: 'Easy Booking', desc: 'Book appointments with just a few clicks. Choose your preferred date and time.', bg: '#eff6ff', iconColor: '#2563eb' },
  { icon: Video, title: 'Video Consultation', desc: 'Connect with doctors through secure video calls from home.', bg: '#f5f3ff', iconColor: '#7c3aed' },
  { icon: FileText, title: 'Digital Records', desc: 'Access medical records, prescriptions, and reports digitally.', bg: '#f0fdf4', iconColor: '#16a34a' },
  { icon: Bell, title: 'Smart Reminders', desc: 'Get timely reminders for upcoming appointments and medications.', bg: '#fff7ed', iconColor: '#ea580c' },
  { icon: Shield, title: 'Verified Doctors', desc: 'All doctors verified with proper credentials and certifications.', bg: '#f0fdfa', iconColor: '#0d9488' },
  { icon: Clock, title: '24/7 Support', desc: 'Round-the-clock customer support for all your queries.', bg: '#fef2f2', iconColor: '#dc2626' },
  { icon: MapPin, title: 'Nearby Doctors', desc: 'Find doctors near your location with integrated map feature.', bg: '#eef2ff', iconColor: '#4f46e5' },
  { icon: CreditCard, title: 'Secure Payments', desc: 'Multiple payment options with bank-grade security.', bg: '#fdf2f8', iconColor: '#db2777' },
]

export default function FeaturesSection() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  return (
    <section style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}>
          <span style={{
            display: 'inline-block', padding: '6px 18px',
            backgroundColor: '#dbeafe', color: '#1d4ed8',
            fontSize: '13px', fontWeight: 600, borderRadius: '50px', marginBottom: '16px',
          }}>Features</span>
          <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#111827', marginBottom: '16px' }}>
            Everything You Need for <span style={{ color: '#2563eb' }}>Healthcare</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280', lineHeight: 1.6 }}>
            Comprehensive healthcare solutions to make your medical journey smooth.
          </p>
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px',
        }}>
          {features.map((f, i) => (
            <div
              key={i}
              onMouseEnter={() => setHoveredIdx(i)}
              onMouseLeave={() => setHoveredIdx(null)}
              style={{
                padding: '28px',
                backgroundColor: '#ffffff',
                border: `1px solid ${hoveredIdx === i ? '#dbeafe' : '#f3f4f6'}`,
                borderRadius: '20px',
                cursor: 'default',
                transition: 'all 0.3s ease',
                boxShadow: hoveredIdx === i ? '0 10px 40px rgba(0,0,0,0.08)' : 'none',
                transform: hoveredIdx === i ? 'translateY(-4px)' : 'translateY(0)',
              }}
            >
              <div style={{
                width: '56px', height: '56px',
                backgroundColor: f.bg, borderRadius: '16px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '20px',
                transition: 'transform 0.3s',
                transform: hoveredIdx === i ? 'scale(1.1)' : 'scale(1)',
              }}>
                <f.icon style={{ width: '28px', height: '28px', color: f.iconColor }} />
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 700, color: '#1f2937', marginBottom: '8px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) {
          section > div > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 640px) {
          section > div > div:last-child { grid-template-columns: 1fr !important; }
          h2 { font-size: 28px !important; }
        }
      `}</style>
    </section>
  )
}