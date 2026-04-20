'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useUsernameValidation, usePhoneValidation } from '@/lib/hooks/useRealTimeValidation'
import { validateEmail, validatePhoneNumber } from '@/lib/auth/auth-helpers'
import toast from 'react-hot-toast'
import { Mail, Lock, User, Phone, Calendar, CheckCircle, XCircle, Loader } from 'lucide-react'

export default function RegisterForm() {
  const router = useRouter()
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

  // Real-time validations (Feature #4 & #5)
  const { isAvailable: usernameAvailable, isChecking: checkingUsername } = 
    useUsernameValidation(formData.fullName)
  
  const { isAvailable: phoneAvailable, isChecking: checkingPhone } = 
    usePhoneValidation(formData.phone)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.fullName || formData.fullName.length < 3) {
      newErrors.fullName = 'Name must be at least 3 characters'
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Invalid email format'
    }

    if (!validatePhoneNumber(formData.phone)) {
      newErrors.phone = 'Invalid phone number (Format: 01XXXXXXXXX)'
    }

    if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select gender'
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Please select date of birth'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast.error('Please fix all errors')
      return
    }

    if (!usernameAvailable) {
      toast.error('Username is already taken')
      return
    }

    if (!phoneAvailable) {
      toast.error('Phone number is already registered')
      return
    }

    setLoading(true)

    try {
      // Sign up user (Feature #11 - Session)
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: {
            full_name: formData.fullName,
            phone_number: formData.phone,
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Create profile
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: authData.user.id,
            full_name: formData.fullName,
            phone_number: formData.phone,
            gender: formData.gender,
            date_of_birth: formData.dateOfBirth,
            role: formData.role
          })

        if (profileError) throw profileError

        // If doctor, create doctor record
        if (formData.role === 'doctor') {
          const { error: doctorError } = await supabase
            .from('doctors')
            .insert({
              user_id: authData.user.id,
              specialty: 'General',
              is_available: false
            })

          if (doctorError) throw doctorError
        }

        // If patient, create patient record
        if (formData.role === 'patient') {
          const patientId = `PAT${Date.now().toString().slice(-8)}`
          const { error: patientError } = await supabase
            .from('patients')
            .insert({
              user_id: authData.user.id,
              patient_id: patientId
            })

          if (patientError) throw patientError
        }

        toast.success('Registration successful! Please check your email to verify.')
        router.push('/auth/verify-email')
      }
    } catch (error: any) {
      console.error('Registration error:', error)
      toast.error(error.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const getUsernameIcon = () => {
    if (formData.fullName.length < 3) return null
    if (checkingUsername) return <Loader className="w-5 h-5 animate-spin text-gray-400" />
    if (usernameAvailable) return <CheckCircle className="w-5 h-5 text-green-500" />
    return <XCircle className="w-5 h-5 text-red-500" />
  }

  const getPhoneIcon = () => {
    if (formData.phone.length < 11) return null
    if (checkingPhone) return <Loader className="w-5 h-5 animate-spin text-gray-400" />
    if (phoneAvailable && validatePhoneNumber(formData.phone)) 
      return <CheckCircle className="w-5 h-5 text-green-500" />
    return <XCircle className="w-5 h-5 text-red-500" />
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Full Name with real-time validation (Feature #4) */}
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

      {/* Email (Feature #5) */}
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

      {/* Phone with real-time validation (Feature #5) */}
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

      {/* Password */}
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

      {/* Confirm Password */}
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

      {/* Gender (Feature #6 - Multiple dropdowns) */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Gender
        </label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className={`w-full px-4 py-3 border rounded-lg outline-none ${
            errors.gender ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
        {errors.gender && <p className="mt-1 text-sm text-red-600">{errors.gender}</p>}
      </div>

      {/* Date of Birth (Feature #14 will be enhanced later) */}
      <Input
        label="Date of Birth"
        name="dateOfBirth"
        type="date"
        value={formData.dateOfBirth}
        onChange={handleChange}
        icon={<Calendar className="w-5 h-5" />}
        error={errors.dateOfBirth}
      />

      {/* Role Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Register As
        </label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none"
        >
          <option value="patient">Patient</option>
          <option value="doctor">Doctor</option>
        </select>
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        fullWidth 
        isLoading={loading}
      >
        Register
      </Button>

      <p className="text-center text-sm text-gray-600 mt-4">
        Already have an account?{' '}
        <a href="/auth/login" className="text-blue-600 hover:underline">
          Login here
        </a>
      </p>
    </form>
  )
}