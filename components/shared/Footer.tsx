import Link from 'next/link'
import { Stethoscope, MapPin, Phone, Mail } from 'lucide-react'
import styles from './Footer.module.scss'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              <div className={styles.logoIcon}><Stethoscope size={20} color="white" /></div>
              <span>Medi<span>Book</span></span>
            </Link>
            <p>Your trusted platform for finding the best doctors and booking appointments online.</p>
          </div>

          <div>
            <h4>Quick Links</h4>
            {['Find Doctors', 'Specialties', 'Book Appointment', 'About Us', 'Contact'].map((l) => (
              <Link key={l} href="#" className={styles.link}>{l}</Link>
            ))}
          </div>

          <div>
            <h4>Services</h4>
            {['Online Consultation', 'Video Appointments', 'Medical Records', 'Lab Reports', 'Prescriptions'].map((s) => (
              <p key={s} className={styles.link}>{s}</p>
            ))}
          </div>

          <div>
            <h4>Contact Us</h4>
            <div className={styles.contactItem}><MapPin size={16} /><span>Dhanmondi, Dhaka-1205</span></div>
            <div className={styles.contactItem}><Phone size={16} /><span>+880 1234-567890</span></div>
            <div className={styles.contactItem}><Mail size={16} /><span>info@medibook.com</span></div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} MediBook. All rights reserved.</p>
      </div>
    </footer>
  )
}