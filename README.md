# Little Sprouts — Pediatric & Vaccination Clinic (Frontend Demo)

Premium single-page website for a pediatric / child vaccination clinic.
React 19 + TypeScript + Vite + Tailwind CSS v4 + Mantine 9 + React Router + Lucide icons.

This is a **frontend-only demo**: forms validate on the client and show a demo notification.
No data is sent or stored.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start dev server (http://localhost:5173)
npm run build      # type-check + production build into dist/
npm run preview    # preview the production build
npm run lint       # lint with oxlint
```

## Editing clinic details

All clinic information lives in `src/config/siteConfig.ts`:

| Field | Purpose |
| --- | --- |
| `clinic.*` | Name, short name, subtitle, taglines, description |
| `doctor.*` | `Dr. [Doctor Name]`, `[Qualification]`, `[Specialization]`, `[Experience]`, introduction |
| `contact.address` | `[Clinic Address]` |
| `contact.phoneDisplay` / `contact.phoneE164` | Displayed phone text / number used for `tel:` links |
| `contact.whatsappNumber` / `whatsappMessage` | Number (country code, digits only) and prefilled text for `wa.me` |
| `contact.email` / `contact.emailHref` | Displayed email / address used for `mailto:` |
| `contact.openingHours` | `[Clinic Timings]` rows |
| `contact.mapEmbedUrl` | Google Maps embed URL — when set, replaces the map placeholder |
| `socials` | Facebook / Instagram / YouTube links |
| `features.showTestimonials` | Set to `false` to hide the sample testimonials section |
| `features.showWhatsAppButton` | Show/hide the WhatsApp button |

Other content:

- Services: `src/data/services.ts`
- FAQ: `src/data/faq.ts`
- Highlights, vaccination cards, "why choose us", steps, testimonials: `src/data/content.ts`
- Navigation: `src/data/navigation.ts`
- Brand colours: `src/index.css` (`@theme`) and `src/theme.ts` (Mantine palette)

## Replacing images

1. Put the new photos in `src/assets/images/` (JPG/WebP, ~1200–1400px wide, under ~250 KB).
2. Either overwrite the existing files with the same names, or update the imports in `src/data/images.ts`.
3. Update `alt`, `width`, `height` and `credit` for each image in `src/data/images.ts`.

| Key | Used in | Recommended ratio |
| --- | --- | --- |
| `hero` | Hero section | landscape 3:2 (cropped to ~square) |
| `doctor` | About Doctor | portrait 2:3 |
| `consultation` | Why Choose Us | landscape 3:2 |
| `vaccination` | Vaccination section | landscape 4:3 / 3:2 |

Current images are free-licence demo photos from Pexels (see `credit` fields). Replace them with the
clinic's own photographs (with consent) before going live.

## Future backend (Laravel + Inertia.js + PostgreSQL)

- `src/services/appointmentService.ts` is the single integration point for appointment requests.
- `src/config/apiConfig.ts` reads `VITE_API_ENABLED` / `VITE_API_BASE_URL` (see `.env.example`).
- Form state and validation live in `src/hooks/useAppointmentForm.ts` and `src/lib/appointmentValidation.ts`,
  separate from UI components.
- Pages live in `src/pages/`, which maps naturally to Inertia page components.
