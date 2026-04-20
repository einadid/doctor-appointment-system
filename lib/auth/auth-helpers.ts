import { createClient } from '@/lib/supabase/client'

const supabase = createClient()

export async function checkUsernameAvailability(username: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('full_name', username)
      .single()

    if (error && error.code === 'PGRST116') return true
    return !data
  } catch {
    return false
  }
}

export async function checkPhoneAvailability(phone: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('phone_number', phone)
      .single()

    if (error && error.code === 'PGRST116') return true
    return !data
  } catch {
    return false
  }
}

export function validatePhoneNumber(phone: string): boolean {
  return /^01[3-9]\d{8}$/.test(phone)
}

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}