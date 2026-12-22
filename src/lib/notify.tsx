import { notifications } from '@mantine/notifications'
import { CircleAlert, CircleCheck } from 'lucide-react'

export function notifyDemoAppointmentReceived() {
  notifications.show({
    title: 'Demo request received — thank you!',
    message:
      'This is a website demo. Backend integration is pending, so no appointment has been booked and your details were not sent or stored.',
    color: 'brand',
    icon: <CircleCheck size={20} />,
    radius: 'lg',
    autoClose: 7000,
  })
}

export function notifySubmissionError() {
  notifications.show({
    title: 'Something went wrong',
    message: 'Your request could not be processed. Please call the clinic instead.',
    color: 'red',
    icon: <CircleAlert size={20} />,
    radius: 'lg',
  })
}
