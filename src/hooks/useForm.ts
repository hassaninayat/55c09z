import { useState, useCallback } from "react"

type ValidatorFn<T> = (value: T[keyof T], values: T) => string | null

type Validators<T> = {
  [K in keyof T]?: ValidatorFn<T>[]
}

/**
 * Resets an object type to its initial empty values (string/number/boolean).
 */
function getInitialValues<T extends Record<string, any>>(fields: T): T {
  const obj = { ...fields }
  Object.keys(obj).forEach((k) => {
    if (typeof obj[k] === "string") obj[k] = ""
    else if (typeof obj[k] === "number") obj[k] = 0
    else if (typeof obj[k] === "boolean") obj[k] = false
    else obj[k] = ""
  })
  return obj
}

interface UseFormOptions<T> {
  initialValues: T
  validators?: Validators<T>
  onSubmit?: (values: T) => Promise<void> | void
  validateOnBlur?: boolean
  validateOnChange?: boolean
}

interface UseFormReturn<T> {
  values: T
  errors: Partial<Record<keyof T, string | null>>
  touched: Partial<Record<keyof T, boolean>>
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  handleBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  handleSubmit: (e?: React.FormEvent<HTMLFormElement>) => Promise<void>
  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void
  setFieldError: <K extends keyof T>(field: K, error: string | null) => void
  isSubmitting: boolean
  resetForm: () => void
}

function useForm<T extends Record<string, any>>({
  initialValues,
  validators = {},
  onSubmit,
  validateOnBlur = true,
  validateOnChange = false,
}: UseFormOptions<T>): UseFormReturn<T> {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof T, string | null>>>({})
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({})
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)

  // Validates all fields or given subset
  const validate = useCallback(
    (fields?: (keyof T)[]): Partial<Record<keyof T, string | null>> => {
      const targetFields = fields ?? (Object.keys(validators) as (keyof T)[])
      const checked: Partial<Record<keyof T, string | null>> = {}
      targetFields.forEach((field) => {
        const vFns = validators[field]
        if (vFns && vFns.length > 0) {
          for (const validateFn of vFns) {
            const error = validateFn(values[field], values)
            if (error) {
              checked[field] = error
              break
            }
          }
          if (!checked[field]) checked[field] = null
        }
      })
      setErrors((curr) => ({ ...curr, ...checked }))
      return checked
    },
    [validators, values]
  )

  // For single field
  const validateField = useCallback(
    (field: keyof T): string | null => {
      const vFns = validators[field]
      if (vFns && vFns.length > 0) {
        for (const validateFn of vFns) {
          const error = validateFn(values[field], values)
          if (error) return error
        }
      }
      return null
    },
    [validators, values]
  )

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value, type, checked } = e.target
      setValues((current) => ({
        ...current,
        [name]: type === "checkbox" ? checked : value,
      }))
      setTouched((current) => ({
        ...current,
        [name]: true,
      }))
      if (validateOnChange && validators[name as keyof T]) {
        const error = validateField(name as keyof T)
        setErrors((errors) => ({ ...errors, [name]: error }))
      }
    },
    [validateOnChange, validators, validateField]
  )

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name } = e.target
      setTouched((curr) => ({ ...curr, [name]: true }))
      if (validateOnBlur && validators[name as keyof T]) {
        const error = validateField(name as keyof T)
        setErrors((errors) => ({ ...errors, [name]: error }))
      }
    },
    [validateField, validateOnBlur, validators]
  )

  const setFieldValue = useCallback(
    <K extends keyof T>(field: K, value: T[K]) => {
      setValues((v) => ({ ...v, [field]: value }))
      setTouched((t) => ({ ...t, [field]: true }))
      if (validateOnChange && validators[field]) {
        const error = validateField(field)
        setErrors((e) => ({ ...e, [field]: error }))
      }
    },
    [validateOnChange, validators, validateField]
  )

  const setFieldError = useCallback(
    <K extends keyof T>(field: K, error: string | null) => {
      setErrors((e) => ({ ...e, [field]: error }))
    },
    []
  )

  const handleSubmit = useCallback(
    async (e?: React.FormEvent<HTMLFormElement>) => {
      if (e && typeof e.preventDefault === "function") e.preventDefault()
      setIsSubmitting(true)
      const allErrors = validate()
      const hasError = Object.values(allErrors).some((error) => error)
      if (hasError) {
        setTouched(
          Object.keys(values).reduce((acc, curr) => {
            acc[curr as keyof T] = true
            return acc
          }, {} as Partial<Record<keyof T, boolean>>)
        )
        setIsSubmitting(false)
        return
      }
      if (onSubmit) {
        await Promise.resolve(onSubmit(values))
      }
      setIsSubmitting(false)
    },
    [validate, values, onSubmit]
  )

  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    setFieldValue,
    setFieldError,
    isSubmitting,
    resetForm,
  }
}

export default useForm