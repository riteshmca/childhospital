import { Select, Textarea, TextInput } from '@mantine/core'
import { Baby, Info, Phone, Send, User } from 'lucide-react'
import { serviceOptions } from '../../data/services'
import { useAppointmentForm } from '../../hooks/useAppointmentForm'
import { MESSAGE_MAX_LENGTH, todayIsoDate } from '../../lib/appointmentValidation'
import { notifyDemoAppointmentReceived, notifySubmissionError } from '../../lib/notify'
import { PrimaryButton } from '../common/PrimaryButton'

interface AppointmentFormProps {
  idPrefix: string
  initialService?: string
  submitLabel?: string
  onSuccess?: () => void
}

export function AppointmentForm({
  idPrefix,
  initialService = '',
  submitLabel = 'Request Appointment',
  onSuccess,
}: AppointmentFormProps) {
  const { values, errors, submitting, setField, validateField, handleSubmit } = useAppointmentForm({
    initialService,
    onSuccess: () => {
      notifyDemoAppointmentReceived()
      onSuccess?.()
    },
    onError: notifySubmissionError,
  })

  const iconProps = { size: 17, strokeWidth: 1.8, className: 'text-muted' }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Appointment request form">
      <div className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
        <TextInput
          id={`${idPrefix}-parentName`}
          name="parentName"
          label="Parent Name"
          placeholder="Your full name"
          autoComplete="name"
          required
          leftSection={<User {...iconProps} />}
          value={values.parentName}
          error={errors.parentName}
          onChange={(event) => setField('parentName', event.currentTarget.value)}
          onBlur={() => values.parentName && validateField('parentName')}
        />
        <TextInput
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          inputMode="tel"
          label="Phone Number"
          placeholder="Mobile number"
          autoComplete="tel"
          required
          leftSection={<Phone {...iconProps} />}
          value={values.phone}
          error={errors.phone}
          onChange={(event) => setField('phone', event.currentTarget.value)}
          onBlur={() => values.phone && validateField('phone')}
        />
        <TextInput
          id={`${idPrefix}-childName`}
          name="childName"
          label="Child's Name"
          placeholder="Child's name"
          required
          leftSection={<Baby {...iconProps} />}
          value={values.childName}
          error={errors.childName}
          onChange={(event) => setField('childName', event.currentTarget.value)}
          onBlur={() => values.childName && validateField('childName')}
        />
        <TextInput
          id={`${idPrefix}-childAge`}
          name="childAge"
          label="Child's Age"
          placeholder="e.g. 8 months or 3 years"
          required
          value={values.childAge}
          error={errors.childAge}
          onChange={(event) => setField('childAge', event.currentTarget.value)}
        />
        <Select
          id={`${idPrefix}-service`}
          name="service"
          label="Select Service"
          placeholder="Choose a service"
          required
          data={serviceOptions}
          value={values.service || null}
          error={errors.service}
          onChange={(value) => setField('service', value ?? '')}
          comboboxProps={{ withinPortal: true, zIndex: 400 }}
          allowDeselect={false}
        />
        <TextInput
          id={`${idPrefix}-preferredDate`}
          name="preferredDate"
          type="date"
          label="Preferred Date"
          required
          min={todayIsoDate()}
          value={values.preferredDate}
          error={errors.preferredDate}
          onChange={(event) => setField('preferredDate', event.currentTarget.value)}
        />
        <Textarea
          id={`${idPrefix}-message`}
          name="message"
          label="Message"
          placeholder="Briefly share what you'd like to discuss (optional)"
          className="sm:col-span-2"
          autosize
          minRows={3}
          maxRows={6}
          maxLength={MESSAGE_MAX_LENGTH}
          value={values.message}
          error={errors.message}
          description={`${values.message.length}/${MESSAGE_MAX_LENGTH}`}
          inputWrapperOrder={['label', 'input', 'description', 'error']}
          onChange={(event) => setField('message', event.currentTarget.value)}
        />
      </div>

      <div className="mt-5 flex items-start gap-2.5 rounded-2xl bg-butter/70 px-4 py-3 text-xs leading-relaxed text-[#7a6224] ring-1 ring-[#f6e2a8]">
        <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
        <p>
          <strong className="font-semibold">Demo form:</strong> backend integration is pending. Submitting will
          not book an appointment, and no information is sent or stored. Please do not share sensitive medical
          details here.
        </p>
      </div>

      <PrimaryButton
        type="submit"
        fullWidth
        loading={submitting}
        className="mt-5"
        rightSection={<Send size={17} />}
      >
        {submitLabel}
      </PrimaryButton>
    </form>
  )
}
