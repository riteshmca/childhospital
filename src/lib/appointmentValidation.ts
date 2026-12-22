import type { AppointmentFormErrors, AppointmentFormValues } from '../types'

export const initialAppointmentValues: AppointmentFormValues = {
  parentName: '',
  phone: '',
  childName: '',
  childAge: '',
  service: '',
  preferredDate: '',
  message: '',
}

export const MESSAGE_MAX_LENGTH = 500

export function todayIsoDate() {
  const now = new Date()
  const offset = now.getTimezoneOffset() * 60_000
  return new Date(now.getTime() - offset).toISOString().slice(0, 10)
}

const namePattern = /^[\p{L}][\p{L}\s.'-]*$/u

export function validateAppointmentField(
  field: keyof AppointmentFormValues,
  values: AppointmentFormValues,
): string | undefined {
  const value = values[field].trim()

  switch (field) {
    case 'parentName':
    case 'childName': {
      const label = field === 'parentName' ? "Parent's name" : "Child's name"
      if (!value) return `${label} is required`
      if (value.length < 2) return `${label} must be at least 2 characters`
      if (!namePattern.test(value)) return `${label} can only contain letters`
      return undefined
    }
    case 'phone': {
      if (!value) return 'Phone number is required'
      if (!/^\+?[\d\s()-]+$/.test(value)) return 'Enter a valid phone number'
      const digits = value.replace(/\D/g, '')
      if (digits.length < 10 || digits.length > 13) return 'Enter a valid 10-digit phone number'
      return undefined
    }
    case 'childAge':
      return value ? undefined : "Child's age is required"
    case 'service':
      return value ? undefined : 'Please select a service'
    case 'preferredDate':
      if (!value) return 'Please choose a preferred date'
      if (value < todayIsoDate()) return 'Preferred date cannot be in the past'
      return undefined
    case 'message':
      return value.length > MESSAGE_MAX_LENGTH
        ? `Message must be under ${MESSAGE_MAX_LENGTH} characters`
        : undefined
  }
}

export function validateAppointment(values: AppointmentFormValues): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {}
  for (const field of Object.keys(values) as (keyof AppointmentFormValues)[]) {
    const error = validateAppointmentField(field, values)
    if (error) errors[field] = error
  }
  return errors
}
