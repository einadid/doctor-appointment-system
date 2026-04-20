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
import styles from './Navbar.module.scss'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/doctors', label: 'Find Doctors' },
  { href: '/specialties', label: 'Specialties' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { user, profile, loading } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const supabase = createClient()
  const router = useRouter()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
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

  return (
    <>
      <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Stethoscope size={22} color="white" />
            </div>
            <div className={styles.logoText}>
              <span>Medi<span className={styles.logoAccent}>Book</span></span>
              <small>Doctor Appointment System</small>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className={styles.desktopNav}>
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop Auth */}
          <div className={styles.desktopAuth}>
            {loading ? (
              <div className={styles.skeleton} />
            ) : user ? (
              <div className={styles.userMenu}>
                <button
                  className={styles.userButton}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  <div className={styles.avatar}>
                    {profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className={styles.userInfo}>
                    <p className={styles.userName}>{profile?.full_name || 'User'}</p>
                    <p className={styles.userRole}>{profile?.role || 'patient'}</p>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`${styles.chevron} ${dropdownOpen ? styles.chevronOpen : ''}`}
                  />
                </button>

                {dropdownOpen && (
                  <>
                    <div className={styles.overlay} onClick={() => setDropdownOpen(false)} />
                    <div className={styles.dropdown}>
                      <Link
                        href={getDashboardLink()}
                        className={styles.dropdownItem}
                        onClick={() => setDropdownOpen(false)}
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>
                      <div className={styles.dropdownDivider} />
                      <button className={styles.dropdownLogout} onClick={handleLogout}>
                        <LogOut size={18} />
                        Logout
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <>
                <Link href="/auth/login" className={styles.loginBtn}>
                  <LogIn size={16} />
                  Login
                </Link>
                <Link href="/auth/register" className={styles.registerBtn}>
                  <UserPlus size={16} />
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className={styles.mobileBtn}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className={styles.mobileMenu}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileLink}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className={styles.mobileDivider} />
            {user ? (
              <>
                <Link
                  href={getDashboardLink()}
                  className={styles.mobileLink}
                  onClick={() => setMobileOpen(false)}
                >
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <button className={styles.mobileLogout} onClick={handleLogout}>
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/auth/login" className={styles.mobileLink} onClick={() => setMobileOpen(false)}>
                  Login
                </Link>
                <Link href="/auth/register" className={styles.mobileRegister} onClick={() => setMobileOpen(false)}>
                  Register
                </Link>
              </>
            )}
          </div>
        )}
      </nav>
      <div className={styles.spacer} />
    </>
  )
}