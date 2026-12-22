/**
 * Backend integration placeholder.
 *
 * The site is currently frontend-only: `enabled` is false, so no form data is ever sent.
 * When the Laravel + Inertia.js + PostgreSQL backend is ready, set `VITE_API_ENABLED=true`
 * and `VITE_API_BASE_URL`, then implement the request in `src/services/appointmentService.ts`
 * (or replace it with an Inertia `router.post` call).
 */
export const apiConfig = {
  enabled: import.meta.env.VITE_API_ENABLED === 'true',
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  endpoints: {
    appointmentRequest: '',
  },
} as const
