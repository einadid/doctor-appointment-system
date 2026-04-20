import RegisterForm from '@/components/forms/RegisterForm'
import { Stethoscope } from 'lucide-react'

export default function RegisterPage() {
  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #eff6ff 0%, #e0e7ff 50%, #f3e8ff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{ width: '100%', maxWidth: '460px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '64px',
            height: '64px',
            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            borderRadius: '16px',
            boxShadow: '0 8px 20px rgba(37, 99, 235, 0.3)',
            marginBottom: '16px',
          }}>
            <Stethoscope style={{ width: '32px', height: '32px', color: 'white' }} />
          </div>
          <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#1f2937', marginBottom: '8px' }}>
            Create Account
          </h1>
          <p style={{ fontSize: '15px', color: '#6b7280' }}>
            Join our healthcare platform today
          </p>
        </div>

        {/* Form Card */}
        <div style={{
          background: '#ffffff',
          borderRadius: '20px',
          padding: '32px',
          boxShadow: '0 4px 25px rgba(0, 0, 0, 0.08)',
        }}>
          <RegisterForm />
        </div>

        {/* Footer */}
        <p style={{ textAlign: 'center', fontSize: '13px', color: '#9ca3af', marginTop: '24px' }}>
          By signing up, you agree to our{' '}
          <a href="#" style={{ color: '#2563eb' }}>Terms</a>
          {' '}and{' '}
          <a href="#" style={{ color: '#2563eb' }}>Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}