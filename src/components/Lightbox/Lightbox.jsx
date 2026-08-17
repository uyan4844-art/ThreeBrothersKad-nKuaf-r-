import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, MessageSquare } from 'lucide-react';
import styles from './Lightbox.module.css';
import Button from '../Button/Button';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { getPlaceholderImageUrl } from '../../utils/imageUtils';
import { useLanguage } from '../../context/LanguageContext';

export default function Lightbox({
  item,
  isOpen,
  onClose,
  onPrev,
  onNext
}) {
  const { t } = useLanguage();
  const fallbackSvg = item ? getPlaceholderImageUrl(item.title, 1200, 1500) : '';
  const [currentSrc, setCurrentSrc] = useState(fallbackSvg);

  const handleKeyDown = useCallback((e) => {
    if (!isOpen) return;
    if (e.key === 'Escape') onClose();
    if (e.key === 'ArrowLeft') onPrev();
    if (e.key === 'ArrowRight') onNext();
  }, [isOpen, onClose, onPrev, onNext]);

  useEffect(() => {
    if (!item) return;
    if (!item.image) {
      setCurrentSrc(fallbackSvg);
      return;
    }

    let isMounted = true;
    const img = new Image();
    img.src = item.image;

    img.onload = () => {
      if (isMounted) setCurrentSrc(item.image);
    };
    img.onerror = () => {
      if (isMounted) setCurrentSrc(fallbackSvg);
    };

    return () => {
      isMounted = false;
    };
  }, [item, fallbackSvg]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !item) return null;

  const localizedItem = t.portfolio?.items?.[item.id] || item;
  const title = localizedItem.title || item.title;
  const description = localizedItem.description || item.description;
  const categoryLabel = localizedItem.categoryLabel || item.categoryLabel;

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Merhaba ThreeBrothers, portfolyonuzdaki "${title}" çalışmanız hakkında randevu ve bilgi almak istiyorum.`
  );

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} ${t.portfolio?.zoomPrompt || 'Detay'}`}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* Top Control Bar */}
        <div className={styles.topBar}>
          <div className={styles.itemMeta}>
            <span className={styles.categoryBadge}>{categoryLabel}</span>
            <h3 className={styles.itemTitle}>{title}</h3>
          </div>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Kapat (Escape)"
          >
            <X size={24} />
          </button>
        </div>

        {/* Center Image Stage */}
        <div className={styles.stage}>
          <button
            type="button"
            className={`${styles.navButton} ${styles.prevButton}`}
            onClick={onPrev}
            aria-label="Önceki Çalışma"
          >
            <ChevronLeft size={28} />
          </button>

          <div className={styles.imageContainer}>
            <img
              src={currentSrc}
              alt={title}
              className={styles.mainImage}
            />
          </div>

          <button
            type="button"
            className={`${styles.navButton} ${styles.nextButton}`}
            onClick={onNext}
            aria-label="Sonraki Çalışma"
          >
            <ChevronRight size={28} />
          </button>
        </div>

        {/* Bottom Details & Direct WhatsApp Action */}
        <div className={styles.bottomBar}>
          <p className={styles.description}>{description}</p>
          <Button
            variant="whatsapp"
            size="md"
            href={whatsappInquiryUrl}
            isExternal
            icon={<MessageSquare size={16} />}
          >
            {t.actions?.bookAppointment || 'Randevu Al'}
          </Button>
        </div>
      </div>
    </div>
  );
}
