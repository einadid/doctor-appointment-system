'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { useUsernameValidation, usePhoneValidation } from '@/lib/hooks/useRealTimeValidation'
import { validateEmail, validatePhoneNumber } from '@/lib/auth/auth-helpers'
import toast from 'react-hot-toast'
import { Mail, Lock, User, Phone, Calendar, CheckCircle, XCircle, Loader, UserCircle, Users } from 'lucide-react'

export default function RegisterForm() {
  const router = useRouter()
  const supabase = createClient()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    gender: '',
    dateOfBirth: '',
    role: 'patient' as 'patient' | 'doctor'
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const { isAvailable: usernameAvailable, isChecking: checkingUsername } =
    useUsernameValidation(formData.fullName)

  const { isAvailable: phoneAvailable, isChecking: checkingPhone } =
    usePhoneValidation(formData.phone)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName || formData.fullName.length < 3) newErrors.fullName = 'Name must be at least 3 characters'
    if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format'
    if (!validatePhoneNumber(formData.phone)) newErrors.phone = 'Invalid phone (Format: 01XXXXXXXXX)'
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    if (!formData.gender) newErrors.gender = 'Please select gender'
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Please select date of birth'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) { toast.error('Please fix all errors'); return }
    if (!usernameAvailable) { toast.error('Username is already taken'); return }
    if (!phoneAvailable) { toast.error('Phone number is already registered'); return }

    setLoading(true)
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: formData.fullName, phone_number: formData.phone }
        }
      })
      if (authError) throw authError

      if (authData.user) {
        const { error: profileError } = await supabase.from('profiles').insert({
          id: authData.user.id,
          full_name: formData.fullName,
          phone_number: formData.phone,
          gender: formData.gender,
          date_of_birth: formData.dateOfBirth,
          role: formData.role
        })
        if (profileError) throw profileError

        if (formData.role === 'doctor') {
          await supabase.from('doctors').insert({ user_id: authData.user.id, specialty: 'General', is_available: false })
        }
        if (formData.role === 'patient') {
          const patientId = `PAT${Date.now().toString().slice(-8)}`
          await supabase.from('patients').insert({ user_id: authData.user.id, patient_id: patientId })
        }

        toast.success('Registration successful! Check your email.')
        router.push('/auth/verify-email')
      }
    } catch (error: any) {
      toast.error(error.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const getUsernameIcon = () => {
    if (formData.fullName.length < 3) return null
    if (checkingUsername) return <Loader className="w-5 h-5 animate-spin" style={{ color: '#3b82f6' }} />
    if (usernameAvailable) return <CheckCircle className="w-5 h-5" style={{ color: '#22c55e' }} />
    return <XCircle className="w-5 h-5" style={{ color: '#ef4444' }} />
  }

  const getPhoneIcon = () => {
    if (formData.phone.length < 11) return null
    if (checkingPhone) return <Loader className="w-5 h-5 animate-spin" style={{ color: '#3b82f6' }} />
    if (phoneAvailable && validatePhoneNumber(formData.phone)) return <CheckCircle className="w-5 h-5" style={{ color: '#22c55e' }} />
    return <XCircle className="w-5 h-5" style={{ color: '#ef4444' }} />
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Input
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Enter your full name"
        icon={<User className="w-5 h-5" />}
        rightIcon={getUsernameIcon()}
        error={errors.fullName}
        success={usernameAvailable && formData.fullName.length >= 3 ? 'Username available' : ''}
      />
      <Input
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="your.email@example.com"
        icon={<Mail className="w-5 h-5" />}
        error={errors.email}
      />
      <Input
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="01XXXXXXXXX"
        icon={<Phone className="w-5 h-5" />}
        rightIcon={getPhoneIcon()}
        error={errors.phone}
        success={phoneAvailable && validatePhoneNumber(formData.phone) ? 'Phone available' : ''}
      />
      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Min. 6 characters"
        icon={<Lock className="w-5 h-5" />}
        error={errors.password}
      />
      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Re-enter password"
        icon={<Lock className="w-5 h-5" />}
        error={errors.confirmPassword}
      />
      <Select
        label="Gender"
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        icon={<UserCircle className="w-5 h-5" />}
        error={errors.gender}
        options={[
          { value: '', label: 'Select Gender' },
          { value: 'male', label: 'Male' },
          { value: 'female', label: 'Female' },
          { value: 'other', label: 'Other' },
        ]}
      />
      <Input
        label="Date of Birth"
        name="dateOfBirth"
        type="date"
        value={formData.dateOfBirth}
        onChange={handleChange}
        icon={<Calendar className="w-5 h-5" />}
        error={errors.dateOfBirth}
      />
      <Select
        label="Register As"
        name="role"
        value={formData.role}
        onChange={handleChange}
        icon={<Users className="w-5 h-5" />}
        options={[
          { value: 'patient', label: 'Patient' },
          { value: 'doctor', label: 'Doctor' },
        ]}
      />
      <Button type="submit" variant="primary" fullWidth isLoading={loading} size="lg">
        Create Account
      </Button>
      <p style={{ textAlign: 'center', fontSize: '14px', color: '#6b7280', marginTop: '8px' }}>
        Already have an account?{' '}
        <a href="/auth/login" style={{ color: '#2563eb', fontWeight: 600 }}>Login here</a>
      </p>
    </form>
  )
}