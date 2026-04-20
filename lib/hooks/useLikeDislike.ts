'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export function useLikeDislike() {
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  const toggleLike = async (commentId: string, userId: string, isLike: boolean) => {
    setLoading(true)
    try {
      // Check if user already reacted
      const { data: existing } = await supabase
        .from('likes')
        .select('*')
        .eq('comment_id', commentId)
        .eq('user_id', userId)
        .single()

      if (existing) {
        // If same reaction, remove it
        if (existing.is_like === isLike) {
          const { error } = await supabase
            .from('likes')
            .delete()
            .eq('id', existing.id)

          if (error) throw error
          return { success: true, action: 'removed' }
        } else {
          // If different reaction, update it
          const { error } = await supabase
            .from('likes')
            .update({ is_like: isLike })
            .eq('id', existing.id)

          if (error) throw error
          return { success: true, action: 'updated' }
        }
      } else {
        // Add new reaction
        const { error } = await supabase
          .from('likes')
          .insert({
            comment_id: commentId,
            user_id: userId,
            is_like: isLike,
          })

        if (error) throw error
        return { success: true, action: 'added' }
      }
    } catch (error: any) {
      console.error('Error toggling like:', error)
      return { success: false, error: error.message }
    } finally {
      setLoading(false)
    }
  }

  const getLikesCount = async (commentId: string) => {
    try {
      const { data, error } = await supabase
        .from('likes')
        .select('is_like')
        .eq('comment_id', commentId)

      if (error) throw error

      const likes = data?.filter(l => l.is_like).length || 0
      const dislikes = data?.filter(l => !l.is_like).length || 0

      return { likes, dislikes }
    } catch (error) {
      console.error('Error getting likes count:', error)
      return { likes: 0, dislikes: 0 }
    }
  }

  const getUserReaction = async (commentId: string, userId: string) => {
    try {
      const { data, error } = await supabase
        .from('likes')
        .select('is_like')
        .eq('comment_id', commentId)
        .eq('user_id', userId)
        .single()

      if (error && error.code !== 'PGRST116') throw error
      return data?.is_like ?? null
    } catch (error) {
      return null
    }
  }

  return { toggleLike, getLikesCount, getUserReaction, loading }
}