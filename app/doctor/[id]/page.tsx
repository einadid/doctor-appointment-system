import { createClient } from '@/lib/supabase/server'
import Navbar from '@/components/shared/Navbar'
import Footer from '@/components/shared/Footer'
import DoctorProfile from '@/components/doctors/DoctorProfile'
import { notFound } from 'next/navigation'

interface Props {
  params: { id: string }
}

export default async function DoctorDetailPage({ params }: Props) {
  const supabase = await createClient()

  const { data: doctor } = await supabase
    .from('doctors')
    .select(`
      *,
      profile:profiles(*)
    `)
    .eq('id', params.id)
    .single()

  if (!doctor) return notFound()

  return (
    <>
      <Navbar />
      <DoctorProfile doctor={doctor} />
      <Footer />
    </>
  )
}