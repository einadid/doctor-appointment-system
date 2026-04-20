import DoctorsList from '@/components/doctors/DoctorsList'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'
import styles from './doctors.module.scss'

export default function DoctorsPage() {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        <div className={styles.hero}>
          <h1>Find Your <span>Doctor</span></h1>
          <p>Choose from 200+ verified and experienced doctors</p>
        </div>
        <DoctorsList />
      </main>
      <Footer />
    </>
  )
}