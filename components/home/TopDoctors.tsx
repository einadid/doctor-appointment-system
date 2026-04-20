'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import StarRating from '@/components/shared/StarRating'
import { Clock, MapPin, ArrowRight } from 'lucide-react'

interface DoctorWithProfile {
  id: string
  specialty: string
  experience_years: number
  consultation_fee: number
  rating: number
  is_available: boolean
  profile: { full_name: string; avatar_url: string | null; gender: string }
}

const avatarColors = [
  'linear-gradient(135deg, #3b82f6, #2563eb)',
  'linear-gradient(135deg, #8b5cf6, #7c3aed)',
  'linear-gradient(135deg, #10b981, #059669)',
  'linear-gradient(135deg, #ec4899, #db2777)',
  'linear-gradient(135deg, #6366f1, #4f46e5)',
  'linear-gradient(135deg, #14b8a6, #0d9488)',
]

export default function TopDoctors() {
  const [doctors, setDoctors] = useState<DoctorWithProfile[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetch = async () => {
      try {
        const { data } = await supabase
          .from('doctors')
          .select('*, profile:profiles(full_name, avatar_url, gender)')
          .eq('is_available', true)
          .order('rating', { ascending: false })
          .limit(8)
        setDoctors(data || [])
      } catch (e) { console.error(e) }
      finally { setLoading(false) }
    }
    fetch()
  }, [])

  if (loading) {
    return (
      <section style={{ padding: '80px 0' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px', textAlign: 'center' }}>
          <p style={{ color: '#9ca3af' }}>Loading doctors...</p>
        </div>
      </section>
    )
  }

  return (
    <section style={{ padding: '80px 0', backgroundColor: '#ffffff' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
          <div>
            <span style={{
              display: 'inline-block', padding: '6px 18px',
              backgroundColor: '#f3e8ff', color: '#7c3aed',
              fontSize: '13px', fontWeight: 600, borderRadius: '50px', marginBottom: '16px',
            }}>Top Rated</span>
            <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#111827' }}>
              Our Best <span style={{ color: '#7c3aed' }}>Doctors</span>
            </h2>
          </div>
          <Link href="/doctors" style={{
            display: 'flex', alignItems: 'center', gap: '6px',
            color: '#2563eb', fontWeight: 600, fontSize: '15px', textDecoration: 'none',
          }}>
            View All <ArrowRight style={{ width: '16px', height: '16px' }} />
          </Link>
        </div>

        {doctors.length === 0 ? (
          <div style={{
            textAlign: 'center', padding: '64px', backgroundColor: '#f9fafb', borderRadius: '20px',
          }}>
            <p style={{ fontSize: '48px', marginBottom: '16px' }}>👨‍⚕️</p>
            <h3 style={{ fontSize: '20px', fontWeight: 700, color: '#1f2937', marginBottom: '8px' }}>
              No Doctors Available Yet
            </h3>
            <p style={{ color: '#6b7280' }}>Doctors will appear here once registered.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
            {doctors.map((doc, i) => (
              <Link key={doc.id} href={`/doctors/${doc.id}`} style={{
                display: 'block', padding: '24px', backgroundColor: '#ffffff',
                border: '1px solid #f3f4f6', borderRadius: '20px',
                textDecoration: 'none', textAlign: 'center',
                transition: 'all 0.3s',
              }}>
                <div style={{
                  width: '72px', height: '72px', borderRadius: '18px',
                  background: avatarColors[i % avatarColors.length],
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'white', fontSize: '24px', fontWeight: 700,
                  margin: '0 auto 16px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                }}>
                  {doc.profile?.full_name?.charAt(0).toUpperCase() || 'D'}
                </div>
                <h3 style={{ fontWeight: 700, color: '#1f2937', marginBottom: '4px', fontSize: '15px' }}>
                  Dr. {doc.profile?.full_name || 'Unknown'}
                </h3>
                <p style={{ fontSize: '13px', color: '#2563eb', fontWeight: 600, marginBottom: '12px' }}>
                  {doc.specialty}
                </p>
                <div style={{ marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                  <StarRating rating={doc.rating || 0} readonly size="sm" />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                    <Clock style={{ width: '14px', height: '14px' }} />
                    <span>{doc.experience_years || 0} years exp.</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#6b7280' }}>
                    <MapPin style={{ width: '14px', height: '14px' }} />
                    <span>Available Now</span>
                  </div>
                </div>
                <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #f3f4f6' }}>
                  <span style={{ fontSize: '20px', fontWeight: 700, color: '#1f2937' }}>
                    ৳{doc.consultation_fee || 500}
                  </span>
                  <span style={{ fontSize: '12px', color: '#9ca3af', marginLeft: '4px' }}>/ visit</span>
                </div>
              </Link>
            ))}
          </div>
        )}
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