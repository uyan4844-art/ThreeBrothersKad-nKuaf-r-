import React from 'react';
import { MessageSquare, PhoneCall } from 'lucide-react';
import styles from './CTA.module.css';
import Button from '../Button/Button';
import { business } from '../../data/business';
import { getWhatsAppUrl, getPhoneCallUrl } from '../../utils/whatsapp';

/**
 * Reusable Conversion Action Banner
 * 
 * @param {Object} props
 * @param {string} [props.badge='HIZLI İLETİŞİM & RANDEVU']
 * @param {string} [props.title='Stilinize Özel Dokunuş İçin Randevunuzu Oluşturun']
 * @param {string} [props.description]
 */
export default function CTA({
  badge = 'HIZLI İLETİŞİM & RANDEVU',
  title = 'Stilinize Özel Dokunuş İçin Randevunuzu Oluşturun',
  description = 'Manavgat salonumuzda kişiye özel saç tasarımı ve renklendirme deneyimi için WhatsApp veya telefon üzerinden anında iletişime geçebilirsiniz.'
}) {
  return (
    <div className={styles.ctaBox}>
      <div className={styles.inner}>
        {badge && <span className={styles.badge}>{badge}</span>}
        <h3 className={styles.title}>{title}</h3>
        {description && <p className={styles.description}>{description}</p>}

        <div className={styles.actions}>
          <Button
            variant="whatsapp"
            size="lg"
            href={getWhatsAppUrl()}
            isExternal
            icon={<MessageSquare size={18} />}
          >
            {business.actions.primaryCta.label}
          </Button>

          <Button
            variant="secondary"
            size="lg"
            href={getPhoneCallUrl()}
            icon={<PhoneCall size={18} />}
          >
            {business.phone.display}
          </Button>
        </div>
      </div>
    </div>
  );
}
