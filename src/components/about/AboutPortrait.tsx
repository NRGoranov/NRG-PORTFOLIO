'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Sigil } from '@/components/site/Sigil'

export function AboutPortrait({ alt }: { alt: string }) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <div className="order-first mx-auto size-44 overflow-hidden rounded-2xl border border-white/10 bg-secondary sm:order-none sm:size-56">
      {unavailable ? (
        <div className="grid size-full place-items-center" aria-hidden="true">
          <Sigil className="h-24 text-foreground" />
        </div>
      ) : (
        <Image
          src="/CVPic.png"
          alt={alt}
          width={377}
          height={377}
          sizes="(min-width: 640px) 224px, 176px"
          priority
          onError={() => setUnavailable(true)}
          className="size-full object-contain"
        />
      )}
    </div>
  )
}
