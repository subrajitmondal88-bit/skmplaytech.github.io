import { useState } from 'react';
import { resolvePublicAssetUrl } from '../utils/legalLogic';

interface ProjectCoverImageProps {
  src: string;
  alt: string;
  index: string;
  title: string;
  className?: string;
}

export function ProjectCoverImage({
  src,
  alt,
  index,
  title,
  className = '',
}: ProjectCoverImageProps) {
  const [failed, setFailed] = useState(false);
  const resolvedSrc = resolvePublicAssetUrl(src, import.meta.env.BASE_URL);

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#171717] via-[#0A0A0A] to-[#000000] p-6 text-white ${className}`}
      >
        <span className="font-mono text-xs text-[#A3A3A3]">{index}</span>
        <span className="font-display text-2xl font-semibold tracking-tight text-white">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-center grayscale contrast-110 ${className}`}
    />
  );
}
