import React from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement> {
  label?: string;
  error?: string;
  icon?: ReactNode;
  as?: 'input' | 'textarea' | 'select';
  options?: { value: string; label: string }[];
  rows?: number;
}

export function Input({
  label,
  error,
  icon,
  as = 'input',
  options,
  className = '',
  ...props
}: InputProps) {
  const inputClasses = [
    styles.input,
    icon ? styles.withIcon : '',
    error ? styles.inputError : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        {icon && <span className={styles.iconContainer}>{icon}</span>}
        
        {as === 'textarea' ? (
          <textarea 
            className={inputClasses} 
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)} 
          />
        ) : as === 'select' ? (
          <select 
            className={inputClasses} 
            {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
          >
            {options?.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        ) : (
          <input 
            className={inputClasses} 
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)} 
          />
        )}
      </div>
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
