import React from 'react';
import { MessageSquare, PhoneCall, Sparkles } from 'lucide-react';
import styles from './FinalCTA.module.css';
import Button from '../../components/Button/Button';
import { business } from '../../data/business';
import { getWhatsAppUrl, getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section className={styles.finalCtaSection} aria-label="Son İletişim Çağrısı">
      <div className="container">
        <div className={`${styles.ctaBox} reveal-item`}>
          {/* Subtle Ambient Background Accent */}
          <div className={styles.glow} aria-hidden="true" />

          <div className={styles.innerContent}>
            <div className={styles.badgeWrapper}>
              <Sparkles size={14} className={styles.sparkleIcon} />
              <span className={styles.badge}>{t.finalCta?.badge || 'THREEBROTHERS BAYAN KUAFÖRÜ · MANAVGAT'}</span>
            </div>

            <h2 className={styles.title}>
              {t.finalCta?.titleLine1} <br />
              <span className={styles.accentText}>{t.finalCta?.titleAccent}</span>{' '}
              {t.finalCta?.titleLine2}
            </h2>

            <p className={styles.subtitle}>
              {t.finalCta?.subtitle}
            </p>

            <div className={styles.actions}>
              <Button
                variant="whatsapp"
                size="lg"
                href={getWhatsAppUrl("Merhaba ThreeBrothers, randevu hakkında bilgi almak istiyorum.")}
                isExternal
                icon={<MessageSquare size={18} />}
                className={styles.primaryBtn}
              >
                {t.finalCta?.primaryBtn || 'Randevu Al (WhatsApp)'}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                href={getPhoneCallUrl()}
                icon={<PhoneCall size={16} />}
                className={styles.secondaryBtn}
              >
                {business.phone.display}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
