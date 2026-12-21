import type { CSSProperties } from 'react';
import type { PhotoSpec } from '@/data/academy';

interface PhotoImgProps {
  photo: PhotoSpec;
  className?: string;
  hero?: boolean;
  eager?: boolean;
  sizes?: string;
  style?: CSSProperties;
  phoneFill?: boolean;
  altOverride?: string;
  thumb?: boolean;
}

export function PhotoImg({
  photo,
  className,
  hero = false,
  eager = false,
  sizes,
  style,
  phoneFill = false,
  altOverride,
  thumb = false,
}: PhotoImgProps) {
  const mergedStyle: CSSProperties = {
    ...(photo.pos ? { objectPosition: photo.pos } : {}),
    ...style,
  };

  if (thumb && photo.thumbWebp) {
    return (
      <img
        src={photo.thumbWebp}
        width={200}
        height={Math.round((photo.height / photo.width) * 200)}
        alt={altOverride ?? photo.alt}
        className={className}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={mergedStyle}
      />
    );
  }

  const resolvedSizes =
    sizes ??
    (hero && phoneFill
      ? '(max-width: 639px) 760px, (max-width: 1023px) 960px, 100vw'
      : photo.sizes);

  const webpSrc = photo.webpSrc ?? photo.src;
  const webpSrcSet = photo.webpSrcSet ?? photo.srcSet;

  return (
    <img
      src={webpSrc}
      srcSet={webpSrcSet}
      sizes={resolvedSizes}
      width={photo.width}
      height={photo.height}
      alt={altOverride ?? photo.alt}
      className={className}
      loading={hero || eager ? 'eager' : 'lazy'}
      decoding={hero ? 'sync' : 'async'}
      fetchPriority={hero ? 'high' : undefined}
      data-phone-fill={phoneFill ? '' : undefined}
      data-source="stand-in"
      data-subject="stand-in"
      style={mergedStyle}
    />
  );
}
