import React, { useState, useRef } from 'react';
import { Star, MessageSquareQuote, ExternalLink, ShieldCheck, PenTool, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Reviews.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import { REVIEWS_SUMMARY, REAL_REVIEWS } from '../../data/reviewsData';
import { useLanguage } from '../../context/LanguageContext';

export default function Reviews() {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Mobile touch swipe handling
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : REAL_REVIEWS.length - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < REAL_REVIEWS.length - 1 ? prev + 1 : 0));
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const activeReview = REAL_REVIEWS[currentIndex] || REAL_REVIEWS[0];
  const locActiveText = t.reviews?.items?.[activeReview.id]?.text || activeReview.text;
  const authorInitial = activeReview.author.charAt(0);

  return (
    <section id="reviews" className={`section ${styles.reviewsSection}`} aria-label={t.reviews?.badge || 'Müşteri Yorumları'}>
      <div className="container">
        {/* Section Heading */}
        <div className="reveal-item">
          <SectionHeading
            badge={t.reviews?.badge || '03 / MÜŞTERİ DEĞERLENDİRMELERİ'}
            title={t.reviews?.title || 'Gerçek Deneyimler, Doğrulanmış Müşteri Yorumları'}
            description={t.reviews?.description || 'Manavgat Demokrasi Bulvarı salonumuzda misafirlerimizin paylaştığı gerçek Google yorumları.'}
          />
        </div>

        {/* Aggregate Google Trust Banner */}
        <div className={`${styles.aggregateBanner} reveal-item`}>
          <div className={styles.aggregateLeft}>
            <div className={styles.googleLogoBadge}>
              <span className={styles.googleG}>G</span>
              <div className={styles.googleBadgeTextGroup}>
                <span className={styles.googleBrandText}>Google Business</span>
                <span className={styles.googleHighlightText}>
                  {t.reviews?.googleWidgetSubtitle || 'Manavgat Kuaför Kategorisinde En Yüksek Puanlı Google İşletmesi (5.0 ★)'}
                </span>
              </div>
            </div>
            <div className={styles.scoreBlock}>
              <span className={styles.scoreNum}>{REVIEWS_SUMMARY.rating.toFixed(1)}</span>
              <div className={styles.scoreMeta}>
                <div className={styles.starsRow} aria-label="5 üzerinden 5 yıldız">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={15} fill="var(--color-accent)" className={styles.goldStar} />
                  ))}
                </div>
                <span className={styles.reviewCountText}>
                  <strong>{REVIEWS_SUMMARY.reviewCount}</strong> {t.reviews?.countLabel || 'Google Değerlendirmesi'}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.aggregateActions}>
            <a
              href={REVIEWS_SUMMARY.googleMapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.writeReviewLink}
              aria-label="Google'da Yorum Yazın"
            >
              <PenTool size={13} />
              <span>{t.reviews?.writeReviewBtn || 'Siz de Yorum Yazın ↗'}</span>
            </a>

            <a
              href={REVIEWS_SUMMARY.googleMapsQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directGoogleLink}
              aria-label="Google Haritalar Yorum Sayfası"
            >
              <span>{t.reviews?.googleCta || 'Tümünü Google\'da İncele'}</span>
              <ExternalLink size={13} />
            </a>
          </div>
        </div>

        {/* Interactive Swipeable Reviews Slider Stage */}
        <div
          className={`${styles.sliderWrapper} reveal-item`}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          aria-label="Müşteri Yorumları Kaydırıcı"
        >
          {/* Main Active Review Card */}
          <div className={styles.sliderStage}>
            <article className={styles.featuredReviewCard} role="region" aria-live="polite">
              {/* Card Header: Stars & Google Badge & Nav Arrows */}
              <div className={styles.cardHeader}>
                <div className={styles.cardStarsAndBadge}>
                  <div className={styles.cardStars} aria-label="5 yıldız">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} fill="var(--color-accent)" className={styles.goldStar} />
                    ))}
                  </div>
                  <div className={styles.cardPlatformBadge}>
                    <span className={styles.cardGoogleG}>G</span>
                    <span>{t.reviews?.googleSource || 'Google'}</span>
                  </div>
                </div>

                <div className={styles.navControls}>
                  <button
                    type="button"
                    className={styles.navBtn}
                    onClick={handlePrev}
                    aria-label={t.reviews?.prevReview || 'Önceki Yorum'}
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    className={styles.navBtn}
                    onClick={handleNext}
                    aria-label={t.reviews?.nextReview || 'Sonraki Yorum'}
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>

              {/* Review Quote Body */}
              <div className={styles.cardBody}>
                <MessageSquareQuote size={24} className={styles.quoteIcon} aria-hidden="true" />
                <p className={styles.quoteText}>
                  “{locActiveText}”
                </p>
              </div>

              {/* Card Footer: Author Profile & Verification */}
              <div className={styles.cardFooter}>
                <div className={styles.authorGroup}>
                  <div className={styles.authorAvatar} aria-hidden="true">
                    <span>{authorInitial}</span>
                  </div>
                  <div className={styles.authorMeta}>
                    <span className={styles.authorName}>{activeReview.author}</span>
                    <span className={styles.authorVerified}>
                      <ShieldCheck size={12} className={styles.verifiedCheckIcon} />
                      {t.reviews?.verifiedBadge || 'Doğrulanmış Ziyaretçi Deneyimi'}
                    </span>
                  </div>
                </div>

                {/* Counter & Swipe Hint */}
                <div className={styles.counterGroup}>
                  <span className={styles.counterText}>
                    <strong>{String(currentIndex + 1).padStart(2, '0')}</strong> / {String(REAL_REVIEWS.length).padStart(2, '0')}
                  </span>
                </div>
              </div>
            </article>
          </div>

          {/* Dots Pagination */}
          <div className={styles.paginationDots} role="tablist" aria-label="Yorum Sayfaları">
            {REAL_REVIEWS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === currentIndex}
                className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ''}`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Yorum ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
