'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/hooks/useAuth'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import {
  Stethoscope, Menu, X, LogIn, UserPlus,
  LayoutDashboard, LogOut, ChevronDown,
} from 'lucide-react'

export default function Navbar() {
  const { user, profile, loading } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    toast.success('Logged out successfully')
    setDropdownOpen(false)
    router.push('/')
    router.refresh()
  }

  const getDashboardLink = () => {
    if (profile?.role === 'admin') return '/admin/dashboard'
    if (profile?.role === 'doctor') return '/doctor/dashboard'
    return '/patient/dashboard'
  }

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/doctors', label: 'Find Doctors' },
    { href: '/specialties', label: 'Specialties' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <>
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backgroundColor: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
        }}>
          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
            <div style={{
              width: '42px', height: '42px',
              background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
            }}>
              <Stethoscope style={{ width: '22px', height: '22px', color: 'white' }} />
            </div>
            <div>
              <span style={{ fontSize: '20px', fontWeight: 800, color: '#1f2937' }}>
                Medi<span style={{ color: '#2563eb' }}>Book</span>
              </span>
              <p style={{ fontSize: '10px', color: '#9ca3af', marginTop: '-4px' }}>
                Doctor Appointment System
              </p>
            </div>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: '#4b5563',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#eff6ff'
                  e.currentTarget.style.color = '#2563eb'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent'
                  e.currentTarget.style.color = '#4b5563'
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }} className="desktop-nav">
            {loading ? (
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#e5e7eb' }} />
            ) : user ? (
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '6px 12px', borderRadius: '12px',
                    border: 'none', backgroundColor: 'transparent',
                    cursor: 'pointer', transition: 'all 0.2s',
                  }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: '14px', fontWeight: 700,
                  }}>
                    {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontSize: '13px', fontWeight: 600, color: '#1f2937' }}>
                      {profile?.full_name || 'User'}
                    </p>
                    <p style={{ fontSize: '10px', color: '#9ca3af', textTransform: 'capitalize' }}>
                      {profile?.role || 'patient'}
                    </p>
                  </div>
                  <ChevronDown style={{
                    width: '16px', height: '16px', color: '#9ca3af',
                    transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s',
                  }} />
                </button>

                {dropdownOpen && (
                  <>
                    <div
                      style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                      onClick={() => setDropdownOpen(false)}
                    />
                    <div style={{
                      position: 'absolute', right: 0, top: '100%', marginTop: '8px',
                      width: '220px', backgroundColor: 'white', borderRadius: '14px',
                      boxShadow: '0 10px 40px rgba(0,0,0,0.12)', border: '1px solid #f3f4f6',
                      padding: '8px', zIndex: 50,
                    }}>
                      <Link
                        href={getDashboardLink()}
                        onClick={() => setDropdownOpen(false)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '10px 14px', borderRadius: '10px',
                          fontSize: '14px', color: '#374151', textDecoration: 'none',
                          transition: 'background 0.2s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#eff6ff'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LayoutDashboard style={{ width: '18px', height: '18px' }} />
                        Dashboard
                      </Link>
                      <div style={{ height: '1px', backgroundColor: '#f3f4f6', margin: '4px 0' }} />
                      <button
                        onClick={handleLogout}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '10px 14px', borderRadius: '10px', width: '100%',
                          fontSize: '14px', color: '#dc2626', border: 'none',
                          backgroundColor: 'transparent', cursor: 'pointer',
                          transition: 'background 0.2s',
                        }}
                        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fef2f2'}
                        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogOut style={{ width: '18px', height: '18px' }} />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth/login" style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '10px 18px', borderRadius: '10px',
                  fontSize: '14px', fontWeight: 500, color: '#4b5563',
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.color = '#2563eb' }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#4b5563' }}
                >
                  <LogIn style={{ width: '16px', height: '16px' }} />
                  Login
                </Link>
                <Link href="/auth/register" style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '10px 20px', borderRadius: '10px',
                  fontSize: '14px', fontWeight: 600, color: 'white',
                  background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
                  textDecoration: 'none',
                  boxShadow: '0 4px 12px rgba(37,99,235,0.3)',
                  transition: 'all 0.2s',
                }}>
                  <UserPlus style={{ width: '16px', height: '16px' }} />
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="mobile-nav"
            style={{
              display: 'none', padding: '8px', borderRadius: '10px',
              border: 'none', backgroundColor: 'transparent', cursor: 'pointer',
            }}
          >
            {mobileOpen ? <X style={{ width: '24px', height: '24px' }} /> : <Menu style={{ width: '24px', height: '24px' }} />}
          </button>
        </div>
      </nav>

      {/* Spacer for fixed navbar */}
      <div style={{ height: '72px' }} />

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav { display: block !important; }
        }
      `}</style>
    </>
  )
}