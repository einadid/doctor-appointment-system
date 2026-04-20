import { Search, UserCheck, CalendarCheck, Heart } from 'lucide-react'
import styles from './HowItWorks.module.scss'

const steps = [
  { step: '01', icon: Search, title: 'Search Doctor', desc: 'Browse verified doctors by specialty or name.' },
  { step: '02', icon: UserCheck, title: 'Check Profile', desc: 'View profiles, ratings, and available slots.' },
  { step: '03', icon: CalendarCheck, title: 'Book Appointment', desc: 'Select date and time, then confirm.' },
  { step: '04', icon: Heart, title: 'Get Treatment', desc: 'Visit the doctor and get best treatment.' },
]

export default function HowItWorks() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>How It Works</span>
          <h2>Book in <span>4 Simple Steps</span></h2>
          <p>Getting a doctor appointment has never been this easy.</p>
        </div>
        <div className={styles.grid}>
          {steps.map((item, i) => (
            <div key={i} className={styles.step}>
              <div className={styles.iconWrap}>
                <item.icon size={40} color="#2563eb" />
                <span className={styles.stepNumber}>{item.step}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}