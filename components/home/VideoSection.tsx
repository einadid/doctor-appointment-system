import styles from './VideoSection.module.scss'

export default function VideoSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.badge}>Watch Video</span>
          <h2>See How We Make Healthcare <span>Simple</span></h2>
          <p>Watch our quick overview video to learn how MediBook works.</p>
          <ul className={styles.list}>
            {['Find verified doctors in seconds', 'Book appointments 24/7',
              'Secure & private consultations', 'Digital prescriptions & records'].map((item, i) => (
              <li key={i}>
                <span className={styles.check}>✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className={styles.video}>
          <iframe
            width="100%"
            height="350"
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="MediBook Demo"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}