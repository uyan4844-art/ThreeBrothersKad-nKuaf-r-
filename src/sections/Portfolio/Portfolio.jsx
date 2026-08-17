import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, MessageSquare, Sparkles, Instagram, ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Portfolio.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ImageBlock from '../../components/ImageBlock/ImageBlock';
import Button from '../../components/Button/Button';
import Lightbox from '../../components/Lightbox/Lightbox';
import { PORTFOLIO_ITEMS } from '../../data/portfolioData';
import { business } from '../../data/business';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Portfolio() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(null);
  
  // Touch swipe support
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const filteredItems = activeCategory === 'all'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  // Reset index when category changes if out of bounds
  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setCurrentIndex(0);
  };

  const currentItem = filteredItems[currentIndex] || filteredItems[0] || PORTFOLIO_ITEMS[0];

  const handlePrev = () => {
    if (filteredItems.length <= 1) return;
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredItems.length - 1));
  };

  const handleNext = () => {
    if (filteredItems.length <= 1) return;
    setCurrentIndex((prev) => (prev < filteredItems.length - 1 ? prev + 1 : 0));
  };

  // Keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      handleNext();
    }
  };

  // Touch handlers for mobile swipe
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
      // Swiped left -> next
      handleNext();
    } else if (diff < -45) {
      // Swiped right -> prev
      handlePrev();
    }
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  const openLightbox = () => {
    const globalIdx = PORTFOLIO_ITEMS.findIndex((item) => item.id === currentItem.id);
    setActiveLightboxIndex(globalIdx !== -1 ? globalIdx : 0);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
  };

  const handleLightboxPrev = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev > 0 ? prev - 1 : PORTFOLIO_ITEMS.length - 1));
  };

  const handleLightboxNext = () => {
    if (activeLightboxIndex === null) return;
    setActiveLightboxIndex((prev) => (prev < PORTFOLIO_ITEMS.length - 1 ? prev + 1 : 0));
  };

  const categories = [
    { id: 'all', label: t.portfolio?.categories?.all || 'Tümü' },
    { id: 'blonde', label: t.portfolio?.categories?.blonde || 'Bej & Sarı Saç' },
    { id: 'ombre', label: t.portfolio?.categories?.ombre || 'Ombre & Sombre' },
    { id: 'highlights', label: t.portfolio?.categories?.highlights || 'Işıltı & BrushLight' },
    { id: 'cut', label: t.portfolio?.categories?.cut || 'Kesim & Kaynak' },
    { id: 'care', label: t.portfolio?.categories?.care || 'Bakım & Keratin' }
  ];

  // Resolve localized text for current active item
  const locCurrentItem = t.portfolio?.items?.[currentItem.id] || t.portfolio?.items?.[currentItem.id.replace('-', '')] || currentItem;
  const currentTitle = locCurrentItem.title || currentItem.title;
  const currentDesc = locCurrentItem.description || currentItem.description;
  const currentCat = locCurrentItem.categoryLabel || currentItem.categoryLabel;

  const currentWhatsAppUrl = getWhatsAppUrl(
    `Merhaba ThreeBrothers, portfolyonuzdaki "${currentTitle}" modeliniz hakkında bilgi ve randevu almak istiyorum.`
  );

  return (
    <section id="portfolio" className={`section ${styles.portfolioSection}`} aria-label={t.nav?.portfolio || 'Çalışmalarımız'}>
      {/* Anchor for external #galeri links */}
      <div id="galeri" className={styles.sectionAnchor} aria-hidden="true" />

      <div className="container">
        {/* Section Header */}
        <div className={styles.introWrapper}>
          <SectionHeading
            badge={t.portfolio?.badge || '01 / ÇALIŞMALARIMIZ'}
            title={t.portfolio?.title || 'Saçta Detay, Renkte Karakter.'}
            description={t.portfolio?.description || 'Her saç tipinin yapısına ve isteklerinize uygun Bej Blonde, ışıltı, kesim ve bakım uygulamalarımız.'}
          />

          {/* Instagram Link Badge */}
          <div className={styles.instagramBadgeRow}>
            <a
              href={business.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.instagramBadgeLink}
              aria-label="ThreeBrothers Instagram Sayfası"
            >
              <Instagram size={15} className={styles.instaIcon} />
              <span>{business.social.instagram.username}</span>
              <ExternalLink size={12} className={styles.extIcon} />
            </a>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div className={styles.filterContainer}>
          <div className={styles.filterScroll} role="tablist" aria-label="Portfolyo Kategorileri">
            {categories.map((cat) => (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={activeCategory === cat.id}
                className={`${styles.filterTab} ${activeCategory === cat.id ? styles.activeTab : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                {activeCategory === cat.id && <span className={styles.activeLine} />}
              </button>
            ))}
          </div>
        </div>

        {/* Compact Interactive Showcase Slider */}
        {filteredItems.length === 0 ? (
          <div className={styles.emptyState}>
            <p className={styles.emptyText}>
              {t.portfolio?.emptyCategory || 'Bu kategoride henüz çalışma fotoğrafı bulunmuyor.'}
            </p>
            <Button variant="secondary" size="sm" onClick={() => handleCategoryChange('all')}>
              {t.portfolio?.categories?.all || 'Tüm Çalışmaları Gör'}
            </Button>
          </div>
        ) : (
          <div
            className={`${styles.showcaseCard} reveal-item`}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            aria-label="İnteraktif Saç Modeli Galerisi"
          >
            {/* Visual Frame with Nav Arrows */}
            <div className={styles.visualColumn}>
              <div className={styles.imageBox}>
                <ImageBlock
                  key={currentItem.id}
                  src={currentItem.image}
                  label={currentTitle}
                  alt={currentTitle}
                  aspectRatio="4 / 3"
                  className={styles.mainImage}
                />

                {/* Top Badges */}
                <div className={styles.topBadgesRow}>
                  <div className={styles.featuredBadge}>
                    <Sparkles size={12} className={styles.sparkleIcon} />
                    <span>{currentCat}</span>
                  </div>

                  <button
                    type="button"
                    className={styles.zoomButton}
                    onClick={openLightbox}
                    aria-label={t.portfolio?.zoomPrompt || 'Fotoğrafı Büyüt'}
                    title={t.portfolio?.zoomPrompt || 'Fotoğrafı Büyüt'}
                  >
                    <ZoomIn size={16} />
                  </button>
                </div>

                {/* Prominent Overlay Navigation Arrows */}
                <div className={styles.arrowControls}>
                  <button
                    type="button"
                    className={`${styles.navArrowBtn} ${styles.prevArrow}`}
                    onClick={handlePrev}
                    aria-label={t.portfolio?.prevWork || 'Önceki Çalışma'}
                  >
                    <ChevronLeft size={22} />
                  </button>

                  <button
                    type="button"
                    className={`${styles.navArrowBtn} ${styles.nextArrow}`}
                    onClick={handleNext}
                    aria-label={t.portfolio?.nextWork || 'Sonraki Çalışma'}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>

                {/* Counter Pill */}
                <div className={styles.counterBadge}>
                  <span>{String(currentIndex + 1).padStart(2, '0')}</span>
                  <span className={styles.counterDivider}>/</span>
                  <span>{String(filteredItems.length).padStart(2, '0')}</span>
                </div>
              </div>
            </div>

            {/* Details & Conversion Column */}
            <div className={styles.detailsColumn}>
              <div className={styles.detailsHeader}>
                <span className={styles.categoryLabel}>{currentCat}</span>
                <h3 className={styles.workTitle}>{currentTitle}</h3>
                <p className={styles.workDesc}>{currentDesc}</p>
              </div>

              {/* Direct WhatsApp Call to Action for Selected Work */}
              <div className={styles.actionWrapper}>
                <Button
                  variant="whatsapp"
                  size="md"
                  href={currentWhatsAppUrl}
                  isExternal
                  icon={<MessageSquare size={17} />}
                  className={styles.inquireModelBtn}
                >
                  {t.portfolio?.inquireWork || 'Bu Modeli Danış & Randevu Al'}
                </Button>
              </div>

              {/* Interactive Thumbnail Selector Strip */}
              {filteredItems.length > 1 && (
                <div className={styles.thumbnailStripWrapper}>
                  <div className={styles.thumbnailStrip} role="tablist" aria-label="Model Önizlemeleri">
                    {filteredItems.map((item, idx) => {
                      const isActive = idx === currentIndex;
                      const loc = t.portfolio?.items?.[item.id] || t.portfolio?.items?.[item.id.replace('-', '')] || item;
                      const thumbTitle = loc.title || item.title;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          className={`${styles.thumbBtn} ${isActive ? styles.activeThumb : ''}`}
                          onClick={() => setCurrentIndex(idx)}
                          aria-label={`Model ${idx + 1}: ${thumbTitle}`}
                        >
                          <img
                            src={item.image}
                            alt=""
                            className={styles.thumbImg}
                            loading="lazy"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeLightboxIndex !== null && PORTFOLIO_ITEMS[activeLightboxIndex] && (
        <Lightbox
          item={PORTFOLIO_ITEMS[activeLightboxIndex]}
          isOpen={activeLightboxIndex !== null}
          onClose={closeLightbox}
          onPrev={handleLightboxPrev}
          onNext={handleLightboxNext}
        />
      )}
    </section>
  );
}
