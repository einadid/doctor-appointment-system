'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Search, Calendar, Shield, Clock, ArrowRight } from 'lucide-react'

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const loadGSAP = async () => {
      try {
        const gsap = (await import('gsap')).default
        gsap.from('.hero-title', { y: 60, opacity: 0, duration: 1, ease: 'power3.out' })
        gsap.from('.hero-sub', { y: 40, opacity: 0, duration: 1, delay: 0.3, ease: 'power3.out' })
        gsap.from('.hero-btns', { y: 30, opacity: 0, duration: 1, delay: 0.6, ease: 'power3.out' })
        gsap.from('.hero-stats', { y: 30, opacity: 0, duration: 1, delay: 0.9, ease: 'power3.out' })
        gsap.from('.hero-img', { x: 60, opacity: 0, duration: 1.2, delay: 0.4, ease: 'power3.out' })
      } catch (e) { console.log('GSAP not loaded') }
    }
    loadGSAP()
  }, [])

  return (
    <section ref={heroRef} style={{
      position: 'relative',
      paddingTop: '80px',
      paddingBottom: '80px',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
    }}>
      {/* Background Blobs */}
      <div style={{
        position: 'absolute', top: '-100px', right: '-100px',
        width: '500px', height: '500px',
        background: 'rgba(147,197,253,0.3)',
        borderRadius: '50%', filter: 'blur(80px)',
      }} />
      <div style={{
        position: 'absolute', bottom: '-100px', left: '-100px',
        width: '500px', height: '500px',
        background: 'rgba(196,181,253,0.3)',
        borderRadius: '50%', filter: 'blur(80px)',
      }} />

      <div style={{
        position: 'relative', maxWidth: '1280px',
        margin: '0 auto', padding: '0 24px',
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '48px', alignItems: 'center',
      }}>
        {/* Left */}
        <div>
          <div className="hero-title" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', backgroundColor: 'rgba(219,234,254,0.8)',
            borderRadius: '50px', marginBottom: '24px',
          }}>
            <div style={{
              width: '8px', height: '8px', backgroundColor: '#2563eb',
              borderRadius: '50%', animation: 'pulse 2s infinite',
            }} />
            <span style={{ fontSize: '14px', fontWeight: 600, color: '#1d4ed8' }}>
              Trusted by 10,000+ Patients
            </span>
          </div>

          <h1 className="hero-title" style={{
            fontSize: '52px', fontWeight: 800, color: '#111827',
            lineHeight: 1.15, marginBottom: '24px',
          }}>
            Book Your{' '}
            <span style={{
              background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Doctor</span>{' '}
            Appointment{' '}
            <span style={{
              background: 'linear-gradient(135deg, #7c3aed, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}>Online</span>
          </h1>

          <p className="hero-sub" style={{
            fontSize: '18px', color: '#6b7280', marginBottom: '32px',
            maxWidth: '500px', lineHeight: 1.7,
          }}>
            Find the best doctors near you. Book appointments instantly,
            get reminders, and manage your health — all in one place.
          </p>

          <div className="hero-btns" style={{
            display: 'flex', gap: '16px', marginBottom: '48px', flexWrap: 'wrap',
          }}>
            <Link href="/doctors" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '16px 32px',
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white', fontWeight: 600, fontSize: '16px',
              borderRadius: '14px', textDecoration: 'none',
              boxShadow: '0 8px 24px rgba(37,99,235,0.35)',
              transition: 'all 0.2s',
            }}>
              <Search style={{ width: '20px', height: '20px' }} />
              Find a Doctor
              <ArrowRight style={{ width: '18px', height: '18px' }} />
            </Link>
            <Link href="/auth/register" style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '16px 32px',
              border: '2px solid #2563eb', color: '#2563eb',
              fontWeight: 600, fontSize: '16px', borderRadius: '14px',
              textDecoration: 'none', backgroundColor: 'white',
              transition: 'all 0.2s',
            }}>
              <Calendar style={{ width: '20px', height: '20px' }} />
              Book Appointment
            </Link>
          </div>

          <div className="hero-stats" style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px',
          }}>
            {[
              { number: '200+', label: 'Expert Doctors' },
              { number: '10K+', label: 'Happy Patients' },
              { number: '50+', label: 'Specialties' },
            ].map((stat) => (
              <div key={stat.label}>
                <p style={{ fontSize: '28px', fontWeight: 800, color: '#111827' }}>{stat.number}</p>
                <p style={{ fontSize: '14px', color: '#6b7280' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Illustration */}
        <div className="hero-img" style={{ position: 'relative' }}>
          <div style={{
            width: '100%', height: '480px',
            background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
            borderRadius: '24px',
            boxShadow: '0 20px 60px rgba(37,99,235,0.3)',
            overflow: 'hidden', position: 'relative',
          }}>
            {/* Decorative Circles */}
            <div style={{
              position: 'absolute', top: '40px', left: '40px',
              width: '80px', height: '80px',
              border: '4px solid rgba(255,255,255,0.15)',
              borderRadius: '50%',
            }} />
            <div style={{
              position: 'absolute', bottom: '80px', right: '40px',
              width: '120px', height: '120px',
              border: '4px solid rgba(255,255,255,0.15)',
              borderRadius: '50%',
            }} />

            {/* Content */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0,
              padding: '40px', color: 'white',
            }}>
              <p style={{ fontSize: '64px', marginBottom: '12px' }}>🩺</p>
              <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>
                Your Health, Our Priority
              </h3>
              <p style={{ color: 'rgba(191,219,254,1)', fontSize: '16px' }}>
                Expert care at your fingertips
              </p>
            </div>
          </div>

          {/* Floating Card 1 */}
          <div style={{
            position: 'absolute', top: '-16px', right: '-16px',
            backgroundColor: 'white', padding: '16px', borderRadius: '16px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            animation: 'float 3s ease-in-out infinite',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '42px', height: '42px', backgroundColor: '#dcfce7',
                borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Shield style={{ width: '22px', height: '22px', color: '#16a34a' }} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#1f2937' }}>Verified</p>
                <p style={{ fontSize: '12px', color: '#9ca3af' }}>All Doctors</p>
              </div>
            </div>
          </div>

          {/* Floating Card 2 */}
          <div style={{
            position: 'absolute', bottom: '-16px', left: '-16px',
            backgroundColor: 'white', padding: '16px', borderRadius: '16px',
            boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            animation: 'float 4s ease-in-out infinite',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '42px', height: '42px', backgroundColor: '#dbeafe',
                borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Clock style={{ width: '22px', height: '22px', color: '#2563eb' }} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: 700, color: '#1f2937' }}>24/7</p>
                <p style={{ fontSize: '12px', color: '#9ca3af' }}>Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        @media (max-width: 768px) {
          section > div > div { grid-template-columns: 1fr !important; }
          .hero-img { display: none !important; }
          h1 { font-size: 36px !important; }
        }
      `}</style>
    </section>
  )
}