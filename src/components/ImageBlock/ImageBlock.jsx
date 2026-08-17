import React, { useState, useEffect } from 'react';
import styles from './ImageBlock.module.css';
import { getPlaceholderImageUrl } from '../../utils/imageUtils';

/**
 * Luxury, robust ImageBlock component
 * 
 * Guarantees:
 * 1. Zero broken image icons (preloads assets via Image constructor).
 * 2. Instant rendering of crisp SVG placeholder with exact aspect ratio.
 * 3. Smooth transition to real photography whenever dropped into public directory.
 * 4. Respects CSS aspect ratios without stretching or collapsing parent grids.
 */
export default function ImageBlock({
  src,
  alt,
  aspectRatio = '4 / 5',
  label = 'ThreeBrothers',
  objectFit = 'cover',
  lazy = true,
  className = '',
  overlay,
  ...rest
}) {
  const fallbackSvg = getPlaceholderImageUrl(label);
  const [currentSrc, setCurrentSrc] = useState(fallbackSvg);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!src) {
      setCurrentSrc(fallbackSvg);
      setIsLoaded(true);
      return;
    }

    let isMounted = true;
    const img = new Image();
    img.src = src;

    img.onload = () => {
      if (isMounted) {
        setCurrentSrc(src);
        setIsLoaded(true);
      }
    };

    img.onerror = () => {
      if (isMounted) {
        setCurrentSrc(fallbackSvg);
        setIsLoaded(true);
      }
    };

    return () => {
      isMounted = false;
    };
  }, [src, fallbackSvg]);

  return (
    <div
      className={`${styles.imageWrapper} ${className}`}
      style={{ aspectRatio }}
      {...rest}
    >
      <img
        src={currentSrc}
        alt={alt || label}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        className={`${styles.image} ${isLoaded ? styles.loaded : ''}`}
        style={{ objectFit }}
      />

      {overlay && <div className={styles.overlay}>{overlay}</div>}
    </div>
  );
}
