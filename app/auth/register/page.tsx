import RegisterForm from '@/components/forms/RegisterForm'
import { Stethoscope } from 'lucide-react'
import Link from 'next/link'
import styles from './register.module.scss'

export default function RegisterPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <div className={styles.logoIcon}>
            <Stethoscope size={32} color="white" />
          </div>
          <h1>Create Account</h1>
          <p>Join our healthcare platform today</p>
        </div>
        <div className={styles.card}>
          <RegisterForm />
        </div>
        <p className={styles.footer}>
          By signing up, you agree to our{' '}
          <Link href="#">Terms</Link> and <Link href="#">Privacy Policy</Link>
        </p>
      </div>
    </div>
  )
}