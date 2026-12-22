import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AppointmentModal } from '../components/modals/AppointmentModal'
import { AppointmentContext } from './appointmentContextValue'

export function AppointmentProvider({ children }: { children: ReactNode }) {
  const [opened, setOpened] = useState(false)
  const [serviceId, setServiceId] = useState('')
  const [formKey, setFormKey] = useState(0)

  const openAppointment = useCallback((nextServiceId = '') => {
    setServiceId(nextServiceId)
    setFormKey((key) => key + 1)
    setOpened(true)
  }, [])

  const closeAppointment = useCallback(() => setOpened(false), [])

  const value = useMemo(() => ({ openAppointment, closeAppointment }), [openAppointment, closeAppointment])

  return (
    <AppointmentContext.Provider value={value}>
      {children}
      <AppointmentModal
        key={formKey}
        opened={opened}
        onClose={closeAppointment}
        initialService={serviceId}
      />
    </AppointmentContext.Provider>
  )
}
