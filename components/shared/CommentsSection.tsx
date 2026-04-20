'use client'

import { useState } from 'react'
import { useRealtimeComments } from '@/lib/hooks/useRealtimeComments'
import { useAuth } from '@/lib/hooks/useAuth'
import CommentItem from './CommentItem'
import { Button } from '@/components/ui/Button'
import { MessageSquare, Send, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

interface CommentsSectionProps {
  doctorId: string
}

export default function CommentsSection({ doctorId }: CommentsSectionProps) {
  const { user } = useAuth()
  const { comments, loading, addComment, deleteComment, refreshComments } = useRealtimeComments(doctorId)
  const [newComment, setNewComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('Please login to comment')
      return
    }

    if (!newComment.trim()) {
      toast.error('Comment cannot be empty')
      return
    }

    setSubmitting(true)
    const result = await addComment(newComment, user.id)

    if (result.success) {
      toast.success('Comment added successfully')
      setNewComment('')
      refreshComments()
    } else {
      toast.error(result.error || 'Failed to add comment')
    }

    setSubmitting(false)
  }

  const handleDelete = async (commentId: string) => {
    const result = await deleteComment(commentId)
    if (result.success) {
      toast.success('Comment deleted')
      refreshComments()
    } else {
      toast.error('Failed to delete comment')
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <MessageSquare className="w-6 h-6 text-blue-600" />
        <h3 className="text-xl font-bold text-gray-800">
          Comments ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      {user && (
        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
              {user.email?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write your comment..."
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
                rows={3}
                disabled={submitting}
              />
              <div className="flex justify-end mt-2">
                <Button
                  type="submit"
                  variant="primary"
                  isLoading={submitting}
                  disabled={!newComment.trim()}
                  icon={<Send className="w-4 h-4" />}
                >
                  Post Comment
                </Button>
              </div>
            </div>
          </div>
        </form>
      )}

      {!user && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-center">
          <p className="text-blue-800">
            Please <a href="/auth/login" className="font-semibold underline">login</a> to add comments
          </p>
        </div>
      )}

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <CommentItem
              key={comment.id}
              comment={comment}
              onDelete={handleDelete}
            />
          ))
        )}
      </div>
    </div>
  )
}