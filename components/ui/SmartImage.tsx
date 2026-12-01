'use client';

import Image from 'next/image';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { withBasePath } from '@/lib/base-path';

const DEFAULT_GRADIENT = 'linear-gradient(150deg,#0B241A 0%,#3A5A40 60%,#D4A856 100%)';

interface SmartImageProps {
  src?: string | null;
  alt: string;
  /** Shown behind the photo, and on its own if the photo is missing or fails to load. */
  gradient?: string;
  sizes?: string;
  priority?: boolean;
  /** Applied to the absolutely-positioned wrapper - use it for zoom / Ken Burns effects. */
  className?: string;
  imgClassName?: string;
}

/**
 * Fills its (relatively positioned) parent. Falls back to a gradient when the
 * photo is missing, so the site looks intentional before you add photography.
 */
export function SmartImage({
  src,
  alt,
  gradient = DEFAULT_GRADIENT,
  sizes = '100vw',
  priority,
  className,
  imgClassName,
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn('absolute inset-0 overflow-hidden', className)} style={{ background: gradient }}>
      {src && !failed && (
        <Image
          src={withBasePath(src)}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          onError={() => setFailed(true)}
          className={cn('object-cover', imgClassName)}
        />
      )}
    </div>
  );
}
