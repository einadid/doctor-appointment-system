'use client'

import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  success?: string
  icon?: React.ReactNode
  rightIcon?: React.ReactNode
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, success, icon, rightIcon, className = '', ...props }, ref) => {

    const getBorderColor = () => {
      if (error) return '#f87171'
      if (success) return '#4ade80'
      return '#e5e7eb'
    }

    const getFocusBorderColor = () => {
      if (error) return '#ef4444'
      if (success) return '#22c55e'
      return '#3b82f6'
    }

    const getBgColor = () => {
      if (error) return '#fef2f2'
      if (success) return '#f0fdf4'
      return '#ffffff'
    }

    return (
      <div style={{ width: '100%' }}>
        {label && (
          <label style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: 600,
            color: '#374151',
            marginBottom: '8px',
          }}>
            {label}
          </label>
        )}
        <div style={{ position: 'relative' }}>
          {icon && (
            <div style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
            }}>
              {icon}
            </div>
          )}
          <input
            ref={ref}
            style={{
              width: '100%',
              padding: '14px 16px',
              paddingLeft: icon ? '48px' : '16px',
              paddingRight: rightIcon ? '48px' : '16px',
              border: `2px solid ${getBorderColor()}`,
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 500,
              color: '#1f2937',
              backgroundColor: getBgColor(),
              outline: 'none',
              transition: 'all 0.2s ease',
              boxSizing: 'border-box',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = getFocusBorderColor()
              e.target.style.boxShadow = `0 0 0 4px ${getFocusBorderColor()}20`
            }}
            onBlur={(e) => {
              e.target.style.borderColor = getBorderColor()
              e.target.style.boxShadow = 'none'
            }}
            {...props}
          />
          {rightIcon && (
            <div style={{
              position: 'absolute',
              right: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 10,
              display: 'flex',
              alignItems: 'center',
            }}>
              {rightIcon}
            </div>
          )}
        </div>
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="#ef4444">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p style={{ fontSize: '13px', fontWeight: 500, color: '#dc2626' }}>{error}</p>
          </div>
        )}
        {success && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="#22c55e">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <p style={{ fontSize: '13px', fontWeight: 500, color: '#16a34a' }}>{success}</p>
          </div>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'