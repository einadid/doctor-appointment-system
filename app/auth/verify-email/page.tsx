import { Mail } from 'lucide-react'
import Link from 'next/link'
import styles from './verify.module.scss'

export default function VerifyEmailPage() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconBox}>
          <Mail size={40} color="#2563eb" />
        </div>
        <h1>Verify Your Email</h1>
        <p>
          We've sent a verification link to your email.
          Please check your inbox and click the link.
        </p>
        <div className={styles.divider} />
        <p className={styles.help}>
          Didn't receive the email? Check spam or{' '}
        </p>
        <div className={styles.actions}>
          <button className={styles.resendBtn}>
            Resend Verification Email
          </button>
          <Link href="/auth/login" className={styles.backBtn}>
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}