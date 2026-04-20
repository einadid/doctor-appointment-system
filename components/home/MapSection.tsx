import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import styles from './MapSection.module.scss'

const contactInfo = [
  { icon: MapPin, label: 'Address', value: '123 Medical Center, Dhanmondi, Dhaka-1205', bg: '#dbeafe', color: '#2563eb' },
  { icon: Phone, label: 'Phone', value: '+880 1234-567890', bg: '#dcfce7', color: '#16a34a' },
  { icon: Mail, label: 'Email', value: 'info@medibook.com', bg: '#f3e8ff', color: '#7c3aed' },
  { icon: Clock, label: 'Hours', value: 'Sat-Thu: 8AM-10PM, Fri: 4PM-10PM', bg: '#fff7ed', color: '#ea580c' },
]

export default function MapSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.badge}>Find Us</span>
          <h2>Our <span>Location</span></h2>
        </div>
        <div className={styles.grid}>
          <div className={styles.info}>
            <h3>Contact Information</h3>
            {contactInfo.map((item, i) => (
              <div key={i} className={styles.infoItem}>
                <div className={styles.infoIcon} style={{ background: item.bg }}>
                  <item.icon size={20} color={item.color} />
                </div>
                <div>
                  <strong>{item.label}</strong>
                  <p>{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className={styles.map}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.2578656758037!2d90.37324661498225!3d23.739261984588977!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563b5e2b3fa0!2sDhanmondi%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}