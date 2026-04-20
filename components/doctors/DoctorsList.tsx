'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import DoctorCard from './DoctorCard'
import DoctorFilter from './DoctorFilter'
import Pagination from '@/components/ui/Pagination'
import { Loader, SearchX } from 'lucide-react'
import styles from './DoctorsList.module.scss'

const ITEMS_PER_PAGE = 8

interface Doctor {
  id: string
  specialty: string
  experience_years: number
  consultation_fee: number
  rating: number
  is_available: boolean
  profile: {
    full_name: string
    gender: string
    avatar_url: string | null
  }
}

export default function DoctorsList() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [filtered, setFiltered] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('')
  const supabase = createClient()

  useEffect(() => {
    fetchDoctors()
  }, [])

  useEffect(() => {
    applyFilters()
    setCurrentPage(1)
  }, [doctors, searchQuery, selectedSpecialty])

  const fetchDoctors = async () => {
    try {
      const { data, error } = await supabase
        .from('doctors')
        .select(`
          *,
          profile:profiles(full_name, gender, avatar_url)
        `)
        .order('rating', { ascending: false })

      if (error) throw error
      setDoctors(data || [])
    } catch (e) {
      console.error(e)
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    let result = [...doctors]

    if (searchQuery) {
      result = result.filter(d =>
        d.profile?.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.specialty?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    if (selectedSpecialty) {
      result = result.filter(d => d.specialty === selectedSpecialty)
    }

    setFiltered(result)
  }

  // Pagination logic (Feature #8)
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE)
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE
  const currentDoctors = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE)

  const specialties = [...new Set(doctors.map(d => d.specialty))].filter(Boolean)

  if (loading) {
    return (
      <div className={styles.loading}>
        <Loader size={40} color="#2563eb" className={styles.spinner} />
        <p>Loading doctors...</p>
      </div>
    )
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
        {/* Filter */}
        <DoctorFilter
          search={searchQuery}
          onSearchChange={setSearchQuery}
          specialty={selectedSpecialty}
          onSpecialtyChange={setSelectedSpecialty}
          specialties={specialties}
        />

        {/* Results Info */}
        <div className={styles.resultInfo}>
          <p>
            Showing <strong>{currentDoctors.length}</strong> of{' '}
            <strong>{filtered.length}</strong> doctors
          </p>
        </div>

        {/* Doctor Cards */}
        {currentDoctors.length === 0 ? (
          <div className={styles.empty}>
            <SearchX size={48} color="#d1d5db" />
            <h3>No doctors found</h3>
            <p>Try changing your search or filters</p>
          </div>
        ) : (
          <div className={styles.grid}>
            {currentDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        )}

        {/* Pagination (Feature #8) */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </div>
    </div>
  )
}