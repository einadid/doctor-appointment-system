'use client'

import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/Button'
import toast from 'react-hot-toast'
import { LogOut } from 'lucide-react'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      
      toast.success('Logged out successfully')
      router.push('/auth/login')
    } catch (error: any) {
      toast.error('Logout failed')
    }
  }

  return (
    <Button onClick={handleLogout} variant="danger">
      <LogOut className="w-4 h-4 mr-2" />
      Logout
    </Button>
  )
}