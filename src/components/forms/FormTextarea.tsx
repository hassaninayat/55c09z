import React, { useState, useId, forwardRef } from "react"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import clsx from "clsx"

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string
  name: string
  value: string
  maxLength?: number
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  required?: boolean
  error?: string | null
  hint?: string
  className?: string
}

const FormTextarea = forwardRef<HTMLTextAreaElement, FormTextareaProps>(
  (
    {
      label,
      name,
      value,
      maxLength = 400,
      onChange,
      required = false,
      error = null,
      hint,
      className,
      ...props
    },
    ref
  ) => {
    const textareaId = useId()
    const charCount = value ? value.length : 0

    return (
      <div className={clsx("w-full", className)}>
        <div className="flex justify-between items-end mb-2 mt-1">
          <Label
            htmlFor={textareaId}
            className={clsx(
              "block text-sm font-medium transition-colors",
              required ? "after:content-['*'] after:ml-0.5 after:text-blue-600 dark:after:text-blue-400" : ""
            )}
          >
            {label}
          </Label>
          {maxLength && (
            <span
              className={clsx(
                "text-xs tabular-nums select-none",
                charCount === maxLength
                  ? "text-red-600 dark:text-red-400 font-semibold"
                  : "text-gray-500 dark:text-gray-400"
              )}
              aria-live="polite"
            >
              {charCount}/{maxLength}
            </span>
          )}
        </div>
        <Textarea
          id={textareaId}
          name={name}
          value={value}
          maxLength={maxLength}
          onChange={onChange}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
          className={clsx(
            "transition-colors min-h-[112px] resize-y shadow-inner rounded-xl px-4 py-3 font-sans bg-white dark:bg-slate-900/70 placeholder-gray-400 text-base focus:ring-2 outline-none focus:ring-blue-600/70 focus:border-blue-500 border border-gray-200 dark:border-slate-700",
            error
              ? "border-red-500 ring-red-500 focus:ring-red-500 dark:border-red-500 dark:focus:ring-red-400"
              : "border-gray-200 dark:border-slate-700",
            "disabled:bg-gray-100 dark:disabled:bg-slate-800/60",
            className
          )}
          ref={ref}
          {...props}
        />
        {hint && !error ? (
          <p id={`${textareaId}-hint`} className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            {hint}
          </p>
        ) : null}
        {error && (
          <p
            id={`${textareaId}-error`}
            aria-live="assertive"
            className="mt-1 text-xs font-medium text-red-600 dark:text-red-400 flex items-center space-x-1"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)

FormTextarea.displayName = "FormTextarea"

export default FormTextarea