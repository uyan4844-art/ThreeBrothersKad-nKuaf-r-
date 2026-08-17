import React from 'react';
import { Star, ShieldCheck, MapPin, Sparkles, ExternalLink } from 'lucide-react';
import styles from './Trust.module.css';
import { business } from '../../data/business';
import { useLanguage } from '../../context/LanguageContext';

export default function Trust() {
  const { t } = useLanguage();

  return (
    <section id="trust" className={styles.trustSection} aria-label="Google İtibar">
      <div className="container">
        <div className={`${styles.trustCard} reveal-item`}>
          {/* Main Google Rating Stage */}
          <div className={styles.scoreBlock}>
            <span className={styles.platformLabel}>{t.trust?.badge || 'Google Business Doğrulanmış'}</span>
            <div className={styles.scoreRow}>
              <span className={styles.bigScore}>{business.reputation.rating.toFixed(1)}</span>
              <div className={styles.scoreDetails}>
                <div className={styles.starsGroup} aria-label="5 üzerinden 5 yıldız">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill="var(--color-accent)" className={styles.starIcon} />
                  ))}
                </div>
                <span className={styles.reviewCount}>
                  <strong>{business.reputation.reviewCount}</strong> {t.trust?.scoreText || 'Gerçek Değerlendirme'}
                </span>
              </div>
            </div>

            <p className={styles.trustSummary}>
              {t.trust?.summary}
            </p>

            <a
              href={business.address.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.googleMapsLink}
              aria-label="Google Haritalar"
            >
              <span>{t.trust?.mapsLink || 'Google Haritalar\'da İncele'}</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className={styles.verticalDivider} aria-hidden="true" />

          {/* Three Authentic Trust Pillars */}
          <div className={styles.pillarsGrid}>
            <div className={styles.pillarItem}>
              <div className={styles.pillarIconCircle}>
                <ShieldCheck size={20} className={styles.pillarIcon} />
              </div>
              <div className={styles.pillarText}>
                <h3 className={styles.pillarTitle}>{t.trust?.pillar1?.title}</h3>
                <p className={styles.pillarDesc}>
                  {t.trust?.pillar1?.desc}
                </p>
              </div>
            </div>

            <div className={styles.pillarItem}>
              <div className={styles.pillarIconCircle}>
                <Sparkles size={20} className={styles.pillarIcon} />
              </div>
              <div className={styles.pillarText}>
                <h3 className={styles.pillarTitle}>{t.trust?.pillar2?.title}</h3>
                <p className={styles.pillarDesc}>
                  {t.trust?.pillar2?.desc}
                </p>
              </div>
            </div>

            <div className={styles.pillarItem}>
              <div className={styles.pillarIconCircle}>
                <MapPin size={20} className={styles.pillarIcon} />
              </div>
              <div className={styles.pillarText}>
                <h3 className={styles.pillarTitle}>{t.trust?.pillar3?.title}</h3>
                <p className={styles.pillarDesc}>
                  {t.trust?.pillar3?.desc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
