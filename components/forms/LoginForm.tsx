'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'
import { Mail, Lock } from 'lucide-react'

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
          .from('profiles')
          .select('role')
          .eq('id', data.user.id)
          .single()

        toast.success('Login successful!')
        if (profile?.role === 'admin') router.push('/admin/dashboard')
        else if (profile?.role === 'doctor') router.push('/doctor/dashboard')
        else router.push('/patient/dashboard')
      }
    } catch (error: any) {
      toast.error(error.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your.email@example.com"
        icon={<Mail className="w-5 h-5" />}
        required
      />
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Enter your password"
        icon={<Lock className="w-5 h-5" />}
        required
      />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 0' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
          <input type="checkbox" style={{ width: '16px', height: '16px', accentColor: '#2563eb' }} />
          <span style={{ fontSize: '14px', color: '#6b7280' }}>Remember me</span>
        </label>
        <a href="/auth/forgot-password" style={{ fontSize: '14px', fontWeight: 600, color: '#2563eb' }}>
          Forgot Password?
        </a>
      </div>

      <Button type="submit" variant="primary" fullWidth isLoading={loading} size="lg">
        Login to Account
      </Button>

      <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
        Don't have an account?{' '}
        <a href="/auth/register" style={{ color: '#2563eb', fontWeight: 600 }}>Register here</a>
      </p>
    </form>
  )
}