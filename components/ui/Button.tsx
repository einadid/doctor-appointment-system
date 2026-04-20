import { ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  fullWidth?: boolean
  icon?: React.ReactNode
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    fullWidth = false,
    icon,
    disabled,
    ...props
  }, ref) => {

    const getStyles = (): React.CSSProperties => {
      const base: React.CSSProperties = {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        fontWeight: 600,
        borderRadius: '12px',
        border: 'none',
        cursor: disabled || isLoading ? 'not-allowed' : 'pointer',
        opacity: disabled || isLoading ? 0.6 : 1,
        transition: 'all 0.2s ease',
        width: fullWidth ? '100%' : 'auto',
        boxSizing: 'border-box',
      }

      const sizeMap = {
        sm: { padding: '8px 16px', fontSize: '13px' },
        md: { padding: '12px 24px', fontSize: '14px' },
        lg: { padding: '16px 32px', fontSize: '16px' },
      }

      const variantMap: Record<string, React.CSSProperties> = {
        primary: {
          background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
          color: '#ffffff',
          boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
        },
        secondary: {
          background: 'linear-gradient(135deg, #4b5563, #374151)',
          color: '#ffffff',
          boxShadow: '0 4px 14px rgba(75, 85, 99, 0.35)',
        },
        danger: {
          background: 'linear-gradient(135deg, #dc2626, #b91c1c)',
          color: '#ffffff',
          boxShadow: '0 4px 14px rgba(220, 38, 38, 0.35)',
        },
        outline: {
          background: 'transparent',
          color: '#2563eb',
          border: '2px solid #2563eb',
        },
        ghost: {
          background: 'transparent',
          color: '#374151',
        },
      }

      return { ...base, ...sizeMap[size], ...variantMap[variant] }
    }

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        style={getStyles()}
        onMouseOver={(e) => {
          if (!disabled && !isLoading) {
            e.currentTarget.style.transform = 'translateY(-1px)'
            e.currentTarget.style.filter = 'brightness(1.1)'
          }
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = 'translateY(0)'
          e.currentTarget.style.filter = 'brightness(1)'
        }}
        onMouseDown={(e) => {
          if (!disabled && !isLoading) {
            e.currentTarget.style.transform = 'scale(0.98)'
          }
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'translateY(-1px)'
        }}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              style={{ animation: 'spin 1s linear infinite', width: '20px', height: '20px' }}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && icon}
            {children}
          </>
        )}
      </button>
    )
  }
)

Button.displayName = 'Button'