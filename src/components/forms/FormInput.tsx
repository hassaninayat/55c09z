import React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string
  id: string
  type?: string
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  id,
  type = "text",
  error,
  required = false,
  disabled = false,
  className = "",
  ...props
}) => {
  return (
    <div className={`w-full flex flex-col gap-1 ${className}`}>
      <Label
        htmlFor={id}
        className={`font-semibold text-base ${
          error
            ? "text-red-600 dark:text-red-400"
            : "text-slate-700 dark:text-slate-200"
        }`}
      >
        {label}
        {required && (
          <span className="ml-1 text-blue-600 dark:text-blue-400" aria-hidden="true">
            *
          </span>
        )}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        autoComplete={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        disabled={disabled}
        className={`
          transition-all
          border-2 
          ${
            error
              ? "border-red-500 focus:border-red-600 dark:border-red-500 dark:focus:border-red-700"
              : "border-slate-200 focus:border-blue-600 dark:border-slate-800 dark:focus:border-blue-400"
          }
          rounded-xl
          focus:ring-2
          ${
            error
              ? "focus:ring-red-200 dark:focus:ring-red-800"
              : "focus:ring-blue-200 dark:focus:ring-blue-900"
          }
          bg-white dark:bg-slate-900
          shadow-sm
          px-4 py-2
          placeholder:text-slate-400 dark:placeholder:text-slate-500
          text-base font-medium text-slate-900 dark:text-white
        `}
        {...props}
      />
      {error && (
        <span
          id={`${id}-error`}
          role="alert"
          className="text-sm mt-1 text-red-600 dark:text-red-400 font-medium"
        >
          {error}
        </span>
      )}
    </div>
  )
}

export default FormInput