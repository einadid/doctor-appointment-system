'use client'

import { useState } from 'react'
import { useRating } from '@/lib/hooks/useRating'
import { useAuth } from '@/lib/hooks/useAuth'
import StarRating from './StarRating'
import { Button } from '@/components/ui/Button'
import { Star, Loader } from 'lucide-react'
import toast from 'react-hot-toast'
import { formatDistanceToNow } from 'date-fns'

interface RatingSectionProps {
  doctorId: string
}

export default function RatingSection({ doctorId }: RatingSectionProps) {
  const { user } = useAuth()
  const { ratings, averageRating, totalRatings, loading, addRating } = useRating(doctorId)
  const [showForm, setShowForm] = useState(false)
  const [userRating, setUserRating] = useState(5)
  const [review, setReview] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      toast.error('Please login to rate')
      return
    }

    setSubmitting(true)
    const result = await addRating(user.id, userRating, review)

    if (result.success) {
      toast.success('Rating submitted successfully')
      setShowForm(false)
      setReview('')
      setUserRating(5)
    } else {
      toast.error(result.error || 'Failed to submit rating')
    }

    setSubmitting(false)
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
      {/* Header with Average Rating */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Patient Ratings</h3>
            <div className="flex items-center gap-3">
              <div className="text-4xl font-bold text-gray-800">
                {averageRating.toFixed(1)}
              </div>
              <div>
                <StarRating rating={averageRating} readonly size="md" showValue={false} />
                <p className="text-sm text-gray-600 mt-1">
                  Based on {totalRatings} review{totalRatings !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
          </div>

          {user && !showForm && (
            <Button
              onClick={() => setShowForm(true)}
              variant="primary"
              icon={<Star className="w-4 h-4" />}
            >
              Write Review
            </Button>
          )}
        </div>
      </div>

      {/* Rating Form */}
      {showForm && user && (
        <form onSubmit={handleSubmit} className="bg-white rounded-xl border-2 border-blue-200 p-6">
          <h4 className="font-bold text-gray-800 mb-4">Rate this Doctor</h4>
          
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Rating
            </label>
            <StarRating
              rating={userRating}
              onRatingChange={setUserRating}
              size="lg"
              showValue={false}
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Your Review (Optional)
            </label>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Share your experience..."
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              rows={4}
            />
          </div>

          <div className="flex gap-3">
            <Button type="submit" variant="primary" isLoading={submitting} fullWidth>
              Submit Rating
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowForm(false)}
              disabled={submitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      )}

      {/* Ratings List */}
      <div className="space-y-4">
        {ratings.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Star className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500">No ratings yet. Be the first to rate!</p>
          </div>
        ) : (
          ratings.map((rating) => (
            <div
              key={rating.id}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  {rating.profile?.full_name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h5 className="font-semibold text-gray-800">
                        {rating.profile?.full_name || 'Anonymous'}
                      </h5>
                      <p className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(rating.created_at), { addSuffix: true })}
                      </p>
                    </div>
                    <StarRating rating={rating.rating} readonly size="sm" showValue={false} />
                  </div>
                  {rating.review && (
                    <p className="text-gray-700 text-sm">{rating.review}</p>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}