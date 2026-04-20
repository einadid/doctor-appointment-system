import { supabase } from '@/lib/supabase/client'

// Check if username is unique (Feature #4 - Real-time username verification)
export async function checkUsernameAvailability(username: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('full_name', username)
      .single()

    if (error && error.code === 'PGRST116') {
      // No rows returned, username is available
      return true
    }
    
    return !data
  } catch (error) {
    console.error('Error checking username:', error)
    return false
  }
}

// Check if email exists
export async function checkEmailAvailability(email: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', email)
      .single()

    if (error && error.code === 'PGRST116') {
      return true
    }
    
    return !data
  } catch (error) {
    return false
  }
}

// Check if phone number exists (Feature #5)
export async function checkPhoneAvailability(phone: string): Promise<boolean> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('id')
      .eq('phone_number', phone)
      .single()

    if (error && error.code === 'PGRST116') {
      return true
    }
    
    return !data
  } catch (error) {
    return false
  }
}

// Validate phone number format
export function validatePhoneNumber(phone: string): boolean {
  // Bangladesh phone number format: 01XXXXXXXXX (11 digits)
  const bdPhoneRegex = /^01[3-9]\d{8}$/
  return bdPhoneRegex.test(phone)
}

// Validate email format
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}