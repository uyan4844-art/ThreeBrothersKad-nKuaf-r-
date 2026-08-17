import React, { useState, useRef, useCallback } from 'react';
import styles from './BeforeAfterSlider.module.css';

/**
 * Reusable Before / After Interactive Comparison Slider Component
 * 
 * @param {Object} props
 * @param {string} props.beforeImage - URL of before state
 * @param {string} props.afterImage - URL of after state
 * @param {string} [props.beforeLabel='Önce']
 * @param {string} [props.afterLabel='Sonra']
 * @param {string} [props.aspectRatio='4 / 5']
 * @param {string} [props.title]
 */
export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Önce',
  afterLabel = 'Sonra',
  aspectRatio = '4 / 5',
  title = 'Dönüşüm Çalışması',
  className = ''
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = (e) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${className}`}
      style={{ aspectRatio }}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt={`${title} - ${afterLabel}`}
        className={styles.image}
      />
      <span className={`${styles.badge} ${styles.afterBadge}`}>{afterLabel}</span>

      {/* Before Image (Clipped Overlay) */}
      <div
        className={styles.beforeWrapper}
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={`${title} - ${beforeLabel}`}
          className={styles.image}
        />
        <span className={`${styles.badge} ${styles.beforeBadge}`}>{beforeLabel}</span>
      </div>

      {/* Draggable Divider Line */}
      <div
        className={styles.divider}
        style={{ left: `${sliderPosition}%` }}
      >
        <div className={styles.handle}>
          <div className={styles.arrows}>‹ ›</div>
        </div>
      </div>
    </div>
  );
}
