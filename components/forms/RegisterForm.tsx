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
import {
  Mail, Lock, User, Phone, Calendar,
  CheckCircle, XCircle, Loader, UserCircle, Users
} from 'lucide-react'
import styles from './RegisterForm.module.scss'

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
    role: 'patient' as 'patient' | 'doctor',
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
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    if (!formData.fullName || formData.fullName.length < 3)
      newErrors.fullName = 'Name must be at least 3 characters'
    if (!validateEmail(formData.email))
      newErrors.email = 'Invalid email format'
    if (!validatePhoneNumber(formData.phone))
      newErrors.phone = 'Invalid phone (Format: 01XXXXXXXXX)'
    if (formData.password.length < 6)
      newErrors.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = 'Passwords do not match'
    if (!formData.gender)
      newErrors.gender = 'Please select gender'
    if (!formData.dateOfBirth)
      newErrors.dateOfBirth = 'Please select date of birth'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) { toast.error('Please fix all errors'); return }
    if (!usernameAvailable) { toast.error('Username already taken'); return }
    if (!phoneAvailable) { toast.error('Phone already registered'); return }

    setLoading(true)
    try {
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: formData.fullName, phone_number: formData.phone },
        },
      })
      if (authError) throw authError

      if (authData.user) {
        const { error: profileError } = await supabase.from('profiles').insert({
          id: authData.user.id,
          full_name: formData.fullName,
          phone_number: formData.phone,
          gender: formData.gender,
          date_of_birth: formData.dateOfBirth,
          role: formData.role,
        })
        if (profileError) throw profileError

        if (formData.role === 'doctor') {
          await supabase.from('doctors').insert({
            user_id: authData.user.id,
            specialty: 'General',
            is_available: false,
          })
        }
        if (formData.role === 'patient') {
          const patientId = `PAT${Date.now().toString().slice(-8)}`
          await supabase.from('patients').insert({
            user_id: authData.user.id,
            patient_id: patientId,
          })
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

  const getUsernameRightIcon = () => {
    if (formData.fullName.length < 3) return null
    if (checkingUsername) return <Loader size={18} className={styles.spinner} color="#9ca3af" />
    if (usernameAvailable) return <CheckCircle size={18} color="#16a34a" />
    return <XCircle size={18} color="#dc2626" />
  }

  const getPhoneRightIcon = () => {
    if (formData.phone.length < 11) return null
    if (checkingPhone) return <Loader size={18} className={styles.spinner} color="#9ca3af" />
    if (phoneAvailable && validatePhoneNumber(formData.phone))
      return <CheckCircle size={18} color="#16a34a" />
    return <XCircle size={18} color="#dc2626" />
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <Input
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        placeholder="Enter your full name"
        icon={<User size={18} />}
        rightIcon={getUsernameRightIcon()}
        error={errors.fullName}
        success={
          usernameAvailable && formData.fullName.length >= 3
            ? 'Username available' : ''
        }
      />

      <Input
        label="Email Address"
        name="email"
        type="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="your.email@example.com"
        icon={<Mail size={18} />}
        error={errors.email}
      />

      <Input
        label="Phone Number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        placeholder="01XXXXXXXXX"
        icon={<Phone size={18} />}
        rightIcon={getPhoneRightIcon()}
        error={errors.phone}
        success={
          phoneAvailable && validatePhoneNumber(formData.phone)
            ? 'Phone available' : ''
        }
      />

      <Input
        label="Password"
        name="password"
        type="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Min. 6 characters"
        icon={<Lock size={18} />}
        error={errors.password}
      />

      <Input
        label="Confirm Password"
        name="confirmPassword"
        type="password"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Re-enter password"
        icon={<Lock size={18} />}
        error={errors.confirmPassword}
      />

      <Select
        label="Gender"
        name="gender"
        value={formData.gender}
        onChange={handleChange}
        icon={<UserCircle size={18} />}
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
        icon={<Calendar size={18} />}
        error={errors.dateOfBirth}
      />

      <Select
        label="Register As"
        name="role"
        value={formData.role}
        onChange={handleChange}
        icon={<Users size={18} />}
        options={[
          { value: 'patient', label: 'Patient' },
          { value: 'doctor', label: 'Doctor' },
        ]}
      />

      <div className={styles.divider} />

      <Button
        type="submit"
        variant="primary"
        size="lg"
        fullWidth
        isLoading={loading}
        className={styles.submitBtn}
      >
        Create Account
      </Button>

      <p className={styles.footer}>
        Already have an account?{' '}
        <a href="/auth/login">Login here</a>
      </p>
    </form>
  )
}