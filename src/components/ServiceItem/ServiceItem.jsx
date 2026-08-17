import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import styles from './ServiceItem.module.css';
import { getWhatsAppUrl } from '../../utils/whatsapp';

/**
 * Reusable Service Item Component
 * 
 * @param {Object} props
 * @param {string} props.id - Service identifier
 * @param {string} props.name - Service title
 * @param {string} props.shortDescription - Concise service summary
 * @param {string} [props.category] - Service category badge
 * @param {number} props.index - Numerical sequence
 */
export default function ServiceItem({
  id,
  name,
  shortDescription,
  category,
  index
}) {
  const formattedIndex = String(index + 1).padStart(2, '0');
  const whatsappUrl = getWhatsAppUrl(
    `Merhaba, ThreeBrothers "${name}" hizmetiniz hakkında detaylı bilgi ve randevu almak istiyorum.`
  );

  return (
    <article className={styles.item} id={`service-${id}`}>
      <div className={styles.indexCol}>
        <span className={styles.index}>{formattedIndex}</span>
      </div>

      <div className={styles.contentCol}>
        <div className={styles.headerRow}>
          {category && <span className={styles.categoryBadge}>{category}</span>}
          <h3 className={styles.title}>{name}</h3>
        </div>
        <p className={styles.description}>{shortDescription}</p>
      </div>

      <div className={styles.actionCol}>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.inquireButton}
          aria-label={`${name} hakkında randevu veya bilgi al`}
        >
          <span className={styles.inquireText}>Bilgi & Randevu</span>
          <ArrowUpRight size={18} className={styles.icon} />
        </a>
      </div>
    </article>
  );
}
