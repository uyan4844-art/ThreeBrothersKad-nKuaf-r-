import React from 'react';
import styles from './SectionHeading.module.css';

/**
 * Editorial Section Heading Component
 * 
 * @param {Object} props
 * @param {string} [props.badge] - Small uppercase badge/index
 * @param {string} props.title - Main editorial heading
 * @param {string} [props.description] - Subtitle or explanatory text
 * @param {'left' | 'center'} [props.align='left']
 * @param {string} [props.className]
 */
export default function SectionHeading({
  badge,
  title,
  description,
  align = 'left',
  className = ''
}) {
  return (
    <div className={`${styles.headingGroup} ${styles[align]} ${className}`}>
      {badge && (
        <div className={styles.badgeWrapper}>
          <span className={styles.badge}>{badge}</span>
        </div>
      )}
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );
}
