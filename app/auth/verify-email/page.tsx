import { Mail, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-soft p-8 text-center">
          {/* Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 rounded-full mb-6">
            <Mail className="w-10 h-10 text-blue-600" />
          </div>

          {/* Content */}
          <h1 className="text-2xl font-bold text-gray-800 mb-3">
            Verify Your Email
          </h1>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We've sent a verification link to your email address. 
            Please check your inbox and click the link to verify your account.
          </p>

          {/* Divider */}
          <div className="border-t border-gray-200 my-6"></div>

          {/* Help Text */}
          <p className="text-sm text-gray-500 mb-6">
            Didn't receive the email? Check your spam folder or
          </p>

          {/* Actions */}
          <div className="space-y-3">
            <Button variant="primary" fullWidth>
              Resend Verification Email
            </Button>
            <Button variant="ghost" fullWidth icon={<ArrowLeft className="w-4 h-4" />}>
              Back to Login
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}