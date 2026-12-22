import { useCallback, useState, type FormEvent } from 'react'
import {
  initialAppointmentValues,
  validateAppointment,
  validateAppointmentField,
} from '../lib/appointmentValidation'
import { submitAppointmentRequest } from '../services/appointmentService'
import type {
  AppointmentFormErrors,
  AppointmentFormValues,
  AppointmentSubmissionResult,
} from '../types'

interface UseAppointmentFormOptions {
  initialService?: string
  onSuccess?: (result: AppointmentSubmissionResult) => void
  onError?: (error: unknown) => void
}

export function useAppointmentForm({ initialService = '', onSuccess, onError }: UseAppointmentFormOptions = {}) {
  const [values, setValues] = useState<AppointmentFormValues>({
    ...initialAppointmentValues,
    service: initialService,
  })
  const [errors, setErrors] = useState<AppointmentFormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const setField = useCallback(
    (field: keyof AppointmentFormValues, value: string) => {
      const next = { ...values, [field]: value }
      setValues(next)
      if (submitted) {
        setErrors((current) => ({ ...current, [field]: validateAppointmentField(field, next) }))
      }
    },
    [submitted, values],
  )

  const validateField = useCallback(
    (field: keyof AppointmentFormValues) => {
      setErrors((current) => ({ ...current, [field]: validateAppointmentField(field, values) }))
    },
    [values],
  )

  const reset = useCallback((service = '') => {
    setValues({ ...initialAppointmentValues, service })
    setErrors({})
    setSubmitted(false)
  }, [])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)

    const nextErrors = validateAppointment(values)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setSubmitting(true)
    try {
      const result = await submitAppointmentRequest(values)
      reset()
      onSuccess?.(result)
    } catch (error) {
      onError?.(error)
    } finally {
      setSubmitting(false)
    }
  }

  return { values, errors, submitting, setField, validateField, handleSubmit, reset }
}
