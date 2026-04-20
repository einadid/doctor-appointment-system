'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Rating } from '@/lib/types/database.types'

export function useRating(doctorId: string) {
  const [ratings, setRatings] = useState<Rating[]>([])
  const [averageRating, setAverageRating] = useState(0)
  const [totalRatings, setTotalRatings] = useState(0)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    fetchRatings()

    // Subscribe to real-time rating changes
    const channel = supabase
      .channel(`ratings:${doctorId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'ratings',
          filter: `doctor_id=eq.${doctorId}`,
        },
        () => {
          fetchRatings()
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [doctorId])

  const fetchRatings = async () => {
    try {
      const { data, error } = await supabase
        .from('ratings')
        .select(`
          *,
          profile:profiles(*)
        `)
        .eq('doctor_id', doctorId)
        .order('created_at', { ascending: false })

      if (error) throw error

      setRatings(data || [])
      
      // Calculate average
      if (data && data.length > 0) {
        const total = data.reduce((sum, r) => sum + r.rating, 0)
        setAverageRating(total / data.length)
        setTotalRatings(data.length)
      } else {
        setAverageRating(0)
        setTotalRatings(0)
      }
    } catch (error) {
      console.error('Error fetching ratings:', error)
    } finally {
      setLoading(false)
    }
  }

  const addRating = async (userId: string, rating: number, review?: string) => {
    try {
      // Check if user already rated
      const { data: existing } = await supabase
        .from('ratings')
        .select('id')
        .eq('doctor_id', doctorId)
        .eq('user_id', userId)
        .single()

      if (existing) {
        // Update existing rating
        const { error } = await supabase
          .from('ratings')
          .update({ rating, review })
          .eq('id', existing.id)

        if (error) throw error
      } else {
        // Insert new rating
        const { error } = await supabase
          .from('ratings')
          .insert({
            doctor_id: doctorId,
            user_id: userId,
            rating,
            review,
          })

        if (error) throw error
      }

      // Update doctor's average rating
      await updateDoctorRating()

      return { success: true }
    } catch (error: any) {
      console.error('Error adding rating:', error)
      return { success: false, error: error.message }
    }
  }

  const updateDoctorRating = async () => {
    try {
      const { data } = await supabase
        .from('ratings')
        .select('rating')
        .eq('doctor_id', doctorId)

      if (data && data.length > 0) {
        const avg = data.reduce((sum, r) => sum + r.rating, 0) / data.length
        
        await supabase
          .from('doctors')
          .update({ rating: avg })
          .eq('id', doctorId)
      }
    } catch (error) {
      console.error('Error updating doctor rating:', error)
    }
  }

  const deleteRating = async (ratingId: string) => {
    try {
      const { error } = await supabase
        .from('ratings')
        .delete()
        .eq('id', ratingId)

      if (error) throw error

      await updateDoctorRating()
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  return {
    ratings,
    averageRating,
    totalRatings,
    loading,
    addRating,
    deleteRating,
    refreshRatings: fetchRatings,
  }
}