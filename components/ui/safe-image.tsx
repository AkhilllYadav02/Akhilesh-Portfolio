"use client"

import React, { useState } from "react"
import { cn } from "@/lib/utils"

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string
}

/**
 * Image wrapper that gracefully falls back to a local placeholder when an
 * external URL fails to load or expires.
 */
export function SafeImage({
  src,
  fallbackSrc = "/placeholder.svg",
  alt,
  className,
  ...props
}: SafeImageProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc)

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== fallbackSrc) {
          setImgSrc(fallbackSrc)
        }
      }}
      className={cn(className)}
      {...props}
    />
  )
}
