import LoginForm from '@/components/forms/LoginForm'
import { Stethoscope } from 'lucide-react'
import styles from './login.module.scss'

export default function LoginPage() {
  return (
    <div className={styles.page}>
      <div className={styles.wrapper}>
        <div className={styles.header}>
          <div className={styles.logoIcon}>
            <Stethoscope size={32} color="white" />
          </div>
          <h1>Welcome Back</h1>
          <p>Login to access your dashboard</p>
        </div>
        <div className={styles.card}>
          <LoginForm />
        </div>
        <p className={styles.footer}>Protected by enterprise-grade security 🔒</p>
      </div>
    </div>
  )
}