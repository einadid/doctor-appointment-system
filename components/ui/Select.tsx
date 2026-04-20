'use client'

import { SelectHTMLAttributes, forwardRef } from 'react'

interface SelectOption {
  value: string
  label: string
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
  icon?: React.ReactNode
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, icon, ...props }, ref) => {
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
              pointerEvents: 'none',
            }}>
              {icon}
            </div>
          )}
          <select
            ref={ref}
            style={{
              width: '100%',
              padding: '14px 40px 14px 16px',
              paddingLeft: icon ? '48px' : '16px',
              border: `2px solid ${error ? '#f87171' : '#e5e7eb'}`,
              borderRadius: '12px',
              fontSize: '15px',
              fontWeight: 500,
              color: '#1f2937',
              backgroundColor: error ? '#fef2f2' : '#ffffff',
              outline: 'none',
              appearance: 'none',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxSizing: 'border-box',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = error ? '#ef4444' : '#3b82f6'
              e.target.style.boxShadow = `0 0 0 4px ${error ? '#ef444420' : '#3b82f620'}`
            }}
            onBlur={(e) => {
              e.target.style.borderColor = error ? '#f87171' : '#e5e7eb'
              e.target.style.boxShadow = 'none'
            }}
            {...props}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div style={{
            position: 'absolute',
            right: '14px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        {error && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '6px' }}>
            <svg width="16" height="16" viewBox="0 0 20 20" fill="#ef4444">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <p style={{ fontSize: '13px', fontWeight: 500, color: '#dc2626' }}>{error}</p>
          </div>
        )}
      </div>
    )
  }
)

Select.displayName = 'Select'