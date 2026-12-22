import heroDoctorChild from '../assets/images/hero-doctor-child.jpg'
import doctorPortrait from '../assets/images/doctor-portrait.jpg'
import doctorConsultingParents from '../assets/images/doctor-consulting-parents.jpg'
import vaccinationConsultation from '../assets/images/vaccination-consultation.jpg'
import type { ImageAsset } from '../types'

/**
 * All site imagery lives here. To use your own photos, drop the files into
 * `src/assets/images/` and update the imports / alt text below.
 * Current images are free-licence stock photos (Pexels licence) used as demo placeholders.
 */
export const images = {
  hero: {
    src: heroDoctorChild,
    alt: 'Pediatrician gently listening to a young child’s heartbeat with a stethoscope during a check-up',
    width: 1400,
    height: 934,
    credit: 'Photo by Pavel Danilyuk on Pexels',
  },
  doctor: {
    src: doctorPortrait,
    alt: 'Smiling pediatric doctor in a white coat with a stethoscope',
    width: 900,
    height: 1350,
    credit: 'Photo by Antoni Shkraba on Pexels',
  },
  consultation: {
    src: doctorConsultingParents,
    alt: 'Doctor talking with a mother and her daughter during a relaxed consultation',
    width: 1200,
    height: 801,
    credit: 'Photo by Pavel Danilyuk on Pexels',
  },
  vaccination: {
    src: vaccinationConsultation,
    alt: 'Young girl at a calm, child-friendly clinic visit with a healthcare professional',
    width: 1200,
    height: 800,
    credit: 'Photo by Gustavo Fring on Pexels',
  },
} satisfies Record<string, ImageAsset>
