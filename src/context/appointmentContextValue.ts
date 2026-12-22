import { createContext } from 'react'

export interface AppointmentContextValue {
  openAppointment: (serviceId?: string) => void
  closeAppointment: () => void
}

export const AppointmentContext = createContext<AppointmentContextValue | null>(null)
