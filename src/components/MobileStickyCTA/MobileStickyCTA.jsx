import React, { useState, useEffect } from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';
import styles from './MobileStickyCTA.module.css';
import { business } from '../../data/business';
import { getWhatsAppUrl, getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function MobileStickyCTA() {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 240);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      className={`${styles.stickyBar} ${isVisible ? styles.visible : ''}`}
      aria-label="Hızlı İletişim Çubuğu"
      role="region"
    >
      <div className={styles.inner}>
        <a
          href={getPhoneCallUrl()}
          className={styles.callButton}
          aria-label={`Telefonla Ara: ${business.phone.display}`}
        >
          <PhoneCall size={16} />
          <span>{t.mobileSticky?.call || 'Ara'}</span>
        </a>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.whatsappButton}
          aria-label="WhatsApp ile Randevu Al"
        >
          <MessageSquare size={17} />
          <span>{t.mobileSticky?.appointment || 'Randevu Al'}</span>
        </a>
      </div>
    </div>
  );
}
