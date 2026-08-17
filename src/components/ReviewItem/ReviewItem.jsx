import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import styles from './ReviewItem.module.css';

/**
 * Reusable Review Card Component
 * Strictly authentic social proof format
 * 
 * @param {Object} props
 * @param {string} props.author - Reviewer name or anonymized handle
 * @param {string} props.text - Verified review quote
 * @param {string} [props.serviceTag] - Tag for service received
 * @param {string} [props.date] - Optional date
 * @param {number} [props.rating=5] - Rating score
 */
export default function ReviewItem({
  author,
  text,
  serviceTag,
  date,
  rating = 5
}) {
  return (
    <article className={styles.card}>
      <div className={styles.topRow}>
        <div className={styles.stars} aria-label={`${rating} üzerinden 5 yıldız`}>
          {Array.from({ length: rating }).map((_, i) => (
            <Star key={i} size={15} className={styles.starIcon} fill="var(--color-accent)" />
          ))}
        </div>
        <div className={styles.verifiedBadge}>
          <CheckCircle2 size={13} className={styles.checkIcon} />
          <span>Google Doğrulanmış</span>
        </div>
      </div>

      <p className={styles.reviewText}>"{text}"</p>

      <div className={styles.footerRow}>
        <div>
          <h4 className={styles.authorName}>{author}</h4>
          {serviceTag && <span className={styles.serviceTag}>{serviceTag}</span>}
        </div>
        {date && <span className={styles.date}>{date}</span>}
      </div>
    </article>
  );
}
