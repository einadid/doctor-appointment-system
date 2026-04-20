'use client'

import { SelectHTMLAttributes, forwardRef } from 'react'
import styles from './Select.module.scss'

interface SelectOption { value: string; label: string }

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: SelectOption[]
  icon?: React.ReactNode
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, icon, ...props }, ref) => {
    return (
      <div className={styles.field}>
        {label && <label className={styles.label}>{label}</label>}
        <div className={`${styles.selectWrapper} ${error ? styles.error : ''}`}>
          {icon && <span className={styles.icon}>{icon}</span>}
          <select ref={ref} className={styles.select} {...props}>
            {options.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <span className={styles.arrow}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>
        {error && <div className={styles.errorMsg}><span>{error}</span></div>}
      </div>
    )
  }
)

Select.displayName = 'Select'