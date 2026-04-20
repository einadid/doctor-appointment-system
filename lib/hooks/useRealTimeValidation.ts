'use client'

import { useState, useEffect } from 'react'
import { checkUsernameAvailability, checkPhoneAvailability } from '@/lib/auth/auth-helpers'

// Feature #4: Real-time username verification
export function useUsernameValidation(username: string, debounceMs: number = 500) {
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  useEffect(() => {
    if (!username || username.length < 3) {
      setIsAvailable(null)
      return
    }

    setIsChecking(true)
    const timer = setTimeout(async () => {
      const available = await checkUsernameAvailability(username)
      setIsAvailable(available)
      setIsChecking(false)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [username, debounceMs])

  return { isAvailable, isChecking }
}

// Feature #5: Real-time phone validation
export function usePhoneValidation(phone: string, debounceMs: number = 500) {
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const [isChecking, setIsChecking] = useState(false)

  useEffect(() => {
    if (!phone || phone.length < 11) {
      setIsAvailable(null)
      return
    }

    setIsChecking(true)
    const timer = setTimeout(async () => {
      const available = await checkPhoneAvailability(phone)
      setIsAvailable(available)
      setIsChecking(false)
    }, debounceMs)

    return () => clearTimeout(timer)
  }, [phone, debounceMs])

  return { isAvailable, isChecking }
}