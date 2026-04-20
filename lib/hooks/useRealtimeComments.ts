'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Comment } from '@/lib/types/database.types'

export function useRealtimeComments(doctorId: string) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    // Initial fetch
    fetchComments()

    // Subscribe to real-time changes
    const channel = supabase
      .channel(`comments:${doctorId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'comments',
          filter: `doctor_id=eq.${doctorId}`,
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            handleNewComment(payload.new as Comment)
          } else if (payload.eventType === 'DELETE') {
            handleDeleteComment(payload.old.id)
          }
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [doctorId])

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select(`
          *,
          profile:profiles(*),
          likes(is_like)
        `)
        .eq('doctor_id', doctorId)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Calculate likes/dislikes count
      const commentsWithCounts = data?.map(comment => ({
        ...comment,
        likes_count: comment.likes?.filter((l: any) => l.is_like).length || 0,
        dislikes_count: comment.likes?.filter((l: any) => !l.is_like).length || 0,
      })) || []

      setComments(commentsWithCounts)
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleNewComment = async (newComment: Comment) => {
    // Fetch complete comment with profile
    const { data } = await supabase
      .from('comments')
      .select(`
        *,
        profile:profiles(*),
        likes(is_like)
      `)
      .eq('id', newComment.id)
      .single()

    if (data) {
      setComments(prev => [{
        ...data,
        likes_count: 0,
        dislikes_count: 0,
      }, ...prev])
    }
  }

  const handleDeleteComment = (commentId: string) => {
    setComments(prev => prev.filter(c => c.id !== commentId))
  }

  const addComment = async (content: string, userId: string) => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .insert({
          content,
          user_id: userId,
          doctor_id: doctorId,
        })
        .select()
        .single()

      if (error) throw error
      return { success: true, data }
    } catch (error: any) {
      console.error('Error adding comment:', error)
      return { success: false, error: error.message }
    }
  }

  const deleteComment = async (commentId: string) => {
    try {
      const { error } = await supabase
        .from('comments')
        .delete()
        .eq('id', commentId)

      if (error) throw error
      return { success: true }
    } catch (error: any) {
      return { success: false, error: error.message }
    }
  }

  return { comments, loading, addComment, deleteComment, refreshComments: fetchComments }
}