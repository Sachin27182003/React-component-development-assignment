import React, { useState } from 'react';
import { cn } from '../../utils/cn';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password';
  loading?: boolean; // new prop
}


export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  loading = false, // new
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const baseClasses = 'w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500';
  const variantClasses = {
    filled: 'bg-gray-100 border-gray-100',
    outlined: 'bg-white border-gray-300',
    ghost: 'bg-transparent border-transparent',
  };
  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  const handleClear = () => {
    onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>);
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col relative">
      {label && <label htmlFor={label} className=" text-xl font-semibold mb-2 text-gray-700">{label}</label>}
      <div className="relative">
        <input
          id={label}
          type={showPassword ? 'text' : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading} // disable if loading
          aria-invalid={invalid}
          aria-describedby={errorMessage ? `${label}-error` : helperText ? `${label}-helper` : undefined}
          className={cn(
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            { 'border-red-500': invalid },
            { 'cursor-not-allowed': disabled || loading },
            { 'opacity-50': loading } // show semi-transparent input when loading
          )}
        />
        {loading && (
          <div className="absolute inset-y-0 right-0 flex items-center px-3">
            <svg className="animate-spin h-5 w-5 text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
          </div>
        )}
        {value && !loading && (
          <button onClick={handleClear} className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500">
            {/* clear icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24"><path fill="currentColor" d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41z"/></svg>
          </button>
        )}
        {type === 'password' && !loading && (
          <button onClick={togglePasswordVisibility} className="absolute inset-y-0 right-10 px-3 flex items-center text-gray-500" aria-label="toggle password visibility">
            {showPassword ? '👁️' : '🙈'}
          </button>
        )}
      </div>
      {errorMessage && <p id={`${label}-error`} className="mt-1 text-sm text-red-500">{errorMessage}</p>}
      {helperText && !errorMessage && <p id={`${label}-helper`} className="mt-1 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
};
