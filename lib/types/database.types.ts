export type UserRole = 'patient' | 'doctor' | 'admin'
export type Gender = 'male' | 'female' | 'other'
export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed'

export interface Profile {
  id: string
  full_name: string
  phone_number?: string
  gender?: Gender
  date_of_birth?: string
  role: UserRole
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Doctor {
  id: string
  user_id: string
  specialty: string
  qualification?: string
  experience_years?: number
  consultation_fee?: number
  rating: number
  is_available: boolean
  created_at: string
  profile?: Profile
}

export interface Patient {
  id: string
  user_id: string
  patient_id: string
  medical_history?: string
  created_at: string
  profile?: Profile
}

export interface Appointment {
  id: string
  patient_id: string
  doctor_id: string
  appointment_date: string
  appointment_time: string
  status: AppointmentStatus
  notes?: string
  created_at: string
  doctor?: Doctor
  patient?: Patient
}

export interface Comment {
  id: string
  user_id: string
  doctor_id: string
  content: string
  created_at: string
  profile?: Profile
  likes_count?: number
  dislikes_count?: number
  user_reaction?: boolean | null
}

export interface Like {
  id: string
  user_id: string
  comment_id: string
  is_like: boolean
  created_at: string
}

export interface Rating {
  id: string
  user_id: string
  doctor_id: string
  rating: number
  review?: string
  created_at: string
  profile?: Profile
}