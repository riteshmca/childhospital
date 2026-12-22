import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import type { ImageAsset } from '../../types'

interface SmartImageProps {
  image: ImageAsset
  className?: string
  priority?: boolean
  sizes?: string
}

/** Image with explicit dimensions, lazy loading and a branded fallback if the file fails to load. */
export function SmartImage({ image, className = '', priority = false, sizes }: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-mint via-sky to-butter text-brand-700 ${className}`}
      >
        <ImageOff size={32} strokeWidth={1.6} aria-hidden="true" />
        <span className="px-6 text-center text-sm font-medium text-muted">Image unavailable</span>
      </div>
    )
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  )
}
