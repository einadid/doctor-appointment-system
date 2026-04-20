'use client'

import { useState, useEffect } from 'react'
import { Comment } from '@/lib/types/database.types'
import { useLikeDislike } from '@/lib/hooks/useLikeDislike'
import { useAuth } from '@/lib/hooks/useAuth'
import { ThumbsUp, ThumbsDown, Trash2 } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import toast from 'react-hot-toast'

interface CommentItemProps {
  comment: Comment
  onDelete?: (id: string) => void
}

export default function CommentItem({ comment, onDelete }: CommentItemProps) {
  const { user } = useAuth()
  const { toggleLike, getUserReaction } = useLikeDislike()
  const [userReaction, setUserReaction] = useState<boolean | null>(null)
  const [likesCount, setLikesCount] = useState(comment.likes_count || 0)
  const [dislikesCount, setDislikesCount] = useState(comment.dislikes_count || 0)

  useEffect(() => {
    if (user) {
      fetchUserReaction()
    }
  }, [user, comment.id])

  const fetchUserReaction = async () => {
    if (!user) return
    const reaction = await getUserReaction(comment.id, user.id)
    setUserReaction(reaction)
  }

  const handleLike = async () => {
    if (!user) {
      toast.error('Please login to react')
      return
    }

    const result = await toggleLike(comment.id, user.id, true)
    if (result.success) {
      if (result.action === 'removed') {
        setLikesCount(prev => prev - 1)
        setUserReaction(null)
      } else if (result.action === 'added') {
        setLikesCount(prev => prev + 1)
        setUserReaction(true)
      } else if (result.action === 'updated') {
        setLikesCount(prev => prev + 1)
        setDislikesCount(prev => prev - 1)
        setUserReaction(true)
      }
    }
  }

  const handleDislike = async () => {
    if (!user) {
      toast.error('Please login to react')
      return
    }

    const result = await toggleLike(comment.id, user.id, false)
    if (result.success) {
      if (result.action === 'removed') {
        setDislikesCount(prev => prev - 1)
        setUserReaction(null)
      } else if (result.action === 'added') {
        setDislikesCount(prev => prev + 1)
        setUserReaction(false)
      } else if (result.action === 'updated') {
        setDislikesCount(prev => prev + 1)
        setLikesCount(prev => prev - 1)
        setUserReaction(false)
      }
    }
  }

  const handleDelete = () => {
    if (onDelete) {
      onDelete(comment.id)
    }
  }

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
          {comment.profile?.full_name?.charAt(0).toUpperCase() || 'U'}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 mb-1">
            <div>
              <h4 className="font-semibold text-gray-800">
                {comment.profile?.full_name || 'Anonymous'}
              </h4>
              <p className="text-xs text-gray-500">
                {formatDistanceToNow(new Date(comment.created_at), { addSuffix: true })}
              </p>
            </div>

            {user?.id === comment.user_id && (
              <button
                onClick={handleDelete}
                className="text-red-500 hover:text-red-700 p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                title="Delete comment"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Content */}
          <p className="text-gray-700 text-sm mb-3 break-words">
            {comment.content}
          </p>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                userReaction === true
                  ? 'bg-blue-50 text-blue-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ThumbsUp className={`w-4 h-4 ${userReaction === true ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{likesCount}</span>
            </button>

            {/* Dislike Button */}
            <button
              onClick={handleDislike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                userReaction === false
                  ? 'bg-red-50 text-red-600'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ThumbsDown className={`w-4 h-4 ${userReaction === false ? 'fill-current' : ''}`} />
              <span className="text-sm font-medium">{dislikesCount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}