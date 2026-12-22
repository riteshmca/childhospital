import { apiConfig } from '../config/apiConfig'
import type { AppointmentFormValues, AppointmentSubmissionResult } from '../types'

/**
 * Single integration point for appointment requests.
 *
 * Demo mode (current): nothing is sent or stored — the values are discarded.
 * Future: replace the live branch with a Laravel endpoint call or an Inertia `router.post`.
 */
export async function submitAppointmentRequest(
  values: AppointmentFormValues,
): Promise<AppointmentSubmissionResult> {
  if (!apiConfig.enabled) {
    void values
    await new Promise((resolve) => setTimeout(resolve, 700))
    return { mode: 'demo' }
  }

  throw new Error('Backend integration has not been implemented yet.')
}
