import { MantineProvider } from '@mantine/core'
import { Notifications } from '@mantine/notifications'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AppointmentProvider } from './context/AppointmentContext'
import Landing from './pages/Landing'
import NotFound from './pages/NotFound'
import { theme } from './theme'

export default function App() {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <Notifications position="top-right" zIndex={1000} limit={3} />
      <BrowserRouter>
        <AppointmentProvider>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppointmentProvider>
      </BrowserRouter>
    </MantineProvider>
  )
}
