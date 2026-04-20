'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'
import { Mail, Lock } from 'lucide-react'
import styles from './LoginForm.module.scss'

export default function LoginForm() {
  const router = useRouter()
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error

      if (data.user) {
        const { data: profile } = await supabase
          .from('profiles').select('role').eq('id', data.user.id).single()
        toast.success('Login successful!')
        if (profile?.role === 'admin') router.push('/admin/dashboard')
        else if (profile?.role === 'doctor') router.push('/doctor/dashboard')
        else router.push('/patient/dashboard')
        router.refresh()
      }
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your.email@example.com"
        icon={<Mail size={18} />}
        required
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        icon={<Lock size={18} />}
        required
      />

      <div className={styles.row}>
        <label className={styles.remember}>
          <input type="checkbox" />
          <span>Remember me</span>
        </label>
        <a href="/auth/forgot-password" className={styles.forgot}>
          Forgot Password?
        </a>
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth isLoading={loading}>
        Login to Account
      </Button>

      <p className={styles.footer}>
        Don&apos;t have an account?{' '}
        <a href="/auth/register">Register here</a>
      </p>
    </form>
  )
}