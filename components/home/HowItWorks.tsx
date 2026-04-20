'use client'

import { Search, UserCheck, CalendarCheck, Heart } from 'lucide-react'

const steps = [
  { step: '01', icon: Search, title: 'Search Doctor', desc: 'Browse verified doctors by specialty, location, or name.' },
  { step: '02', icon: UserCheck, title: 'Check Profile', desc: 'View profiles, ratings, reviews, and available time slots.' },
  { step: '03', icon: CalendarCheck, title: 'Book Appointment', desc: 'Select preferred date and time, then confirm booking.' },
  { step: '04', icon: Heart, title: 'Get Treatment', desc: 'Visit the doctor at scheduled time and get best treatment.' },
]

export default function HowItWorks() {
  return (
    <section style={{ padding: '80px 0', background: 'linear-gradient(180deg, #f9fafb 0%, #ffffff 100%)' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 64px' }}>
          <span style={{
            display: 'inline-block', padding: '6px 18px',
            backgroundColor: '#dcfce7', color: '#15803d',
            fontSize: '13px', fontWeight: 600, borderRadius: '50px', marginBottom: '16px',
          }}>How It Works</span>
          <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#111827', marginBottom: '16px' }}>
            Book in <span style={{ color: '#16a34a' }}>4 Simple Steps</span>
          </h2>
          <p style={{ fontSize: '16px', color: '#6b7280' }}>
            Getting a doctor appointment has never been this easy.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px',
        }}>
          {steps.map((item, i) => (
            <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                width: '96px', height: '96px',
                backgroundColor: 'white', borderRadius: '24px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                marginBottom: '24px', position: 'relative',
                transition: 'all 0.3s',
              }}>
                <item.icon style={{ width: '40px', height: '40px', color: '#2563eb' }} />
                <span style={{
                  position: 'absolute', top: '-8px', right: '-8px',
                  width: '32px', height: '32px',
                  background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
                  borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '12px', fontWeight: 700,
                }}>
                  {item.step}
                </span>
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#1f2937', marginBottom: '8px' }}>
                {item.title}
              </h3>
              <p style={{ fontSize: '14px', color: '#6b7280', lineHeight: 1.6, maxWidth: '250px', margin: '0 auto' }}>
                {item.desc}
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
        }
      `}</style>
    </section>
  )
}