import React from 'react';
import { MapPin, Clock, Phone, Navigation, CreditCard, Smile, Coffee, CalendarCheck } from 'lucide-react';
import styles from './Location.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { business } from '../../data/business';
import { getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Location() {
  const { t } = useLanguage();

  const daysMap = [
    { key: 'monday', day: t.location?.days?.monday || 'Pazartesi', hours: t.location?.days?.closed || 'Kapalı', isOpen: false },
    { key: 'tuesday', day: t.location?.days?.tuesday || 'Salı', hours: '08:30 – 20:30', isOpen: true },
    { key: 'wednesday', day: t.location?.days?.wednesday || 'Çarşamba', hours: '08:30 – 20:30', isOpen: true },
    { key: 'thursday', day: t.location?.days?.thursday || 'Perşembe', hours: '08:30 – 20:30', isOpen: true },
    { key: 'friday', day: t.location?.days?.friday || 'Cuma', hours: '08:30 – 20:30', isOpen: true },
    { key: 'saturday', day: t.location?.days?.saturday || 'Cumartesi', hours: '08:30 – 20:30', isOpen: true },
    { key: 'sunday', day: t.location?.days?.sunday || 'Pazar', hours: '08:30 – 20:30', isOpen: true }
  ];

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent('Bahçelievler Mah. Demokrasi Blv. No:8, Manavgat, Antalya')}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className={`section ${styles.locationSection}`} aria-label={t.nav?.location || 'Konum ve İletişim'}>
      <div className="container">
        {/* Section Heading */}
        <div className="reveal-item">
          <SectionHeading
            badge={t.location?.badge || '07 / KONUM & ULAŞIM'}
            title={t.location?.title || "Manavgat Demokrasi Bulvarı'nda Kolay Ulaşılabilir Adres"}
            description={t.location?.description || "Demokrasi Bulvarı No:8 üzerindeki salonumuz, Manavgat merkezde ferah ve merkezi bir konumdadır."}
          />
        </div>

        {/* Fully Responsive Grid Container (1 col mobile, 2 cols desktop) */}
        <div className={styles.locationGrid}>
          {/* Left Column: Verified Business Information Card */}
          <div className={`${styles.detailsCard} reveal-item`}>
            <div className={styles.cardMainContent}>
              {/* Address */}
              <div className={styles.infoBlock}>
                <div className={styles.iconCircle}>
                  <MapPin size={20} className={styles.icon} />
                </div>
                <div className={styles.infoContent}>
                  <span className={styles.blockLabel}>{t.location?.addressLabel || 'Salon Adresi'}</span>
                  <p className={styles.addressText}>{business.address.full}</p>
                  <span className={styles.regionTag}>{t.location?.regionTag || 'Demokrasi Bulvarı · Manavgat / Antalya'}</span>
                </div>
              </div>

              {/* Operating Schedule Table */}
              <div className={styles.infoBlock}>
                <div className={styles.iconCircle}>
                  <Clock size={20} className={styles.icon} />
                </div>
                <div className={styles.infoContent}>
                  <span className={styles.blockLabel}>{t.location?.scheduleLabel || 'Çalışma Saatleri'}</span>
                  <ul className={styles.hoursTable}>
                    {daysMap.map((item) => (
                      <li key={item.key} className={styles.hoursRow}>
                        <span className={styles.day}>{item.day}</span>
                        <span className={item.isOpen ? styles.openHours : styles.closedHours}>
                          {item.hours}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Direct Telephones */}
              <div className={styles.infoBlock}>
                <div className={styles.iconCircle}>
                  <Phone size={20} className={styles.icon} />
                </div>
                <div className={styles.infoContent}>
                  <span className={styles.blockLabel}>{t.location?.phoneLabel || 'Telefon & Randevu Hatları'}</span>
                  <div className={styles.phonesList}>
                    <a href={getPhoneCallUrl(business.phone.primary.raw)} className={styles.phoneLink}>
                      <span className={styles.phoneTag}>Ana Hat & WhatsApp:</span> {business.phone.primary.display}
                    </a>
                    <a href={getPhoneCallUrl(business.phone.secondary.raw)} className={styles.phoneLink}>
                      <span className={styles.phoneTag}>Alternatif Hat:</span> {business.phone.secondary.display}
                    </a>
                  </div>
                </div>
              </div>

              {/* Amenities & Payment Badges (2-column on small screens) */}
              <div className={styles.amenitiesSection}>
                <span className={styles.amenitiesHeading}>{t.location?.amenitiesTitle || 'Salon Olanakları & Ödeme'}</span>
                <div className={styles.amenitiesGrid}>
                  <div className={styles.amenityBadge}>
                    <CreditCard size={14} className={styles.amenityIcon} />
                    <span className={styles.amenityText}>Kredi & Banka Kartı Geçerli</span>
                  </div>
                  <div className={styles.amenityBadge}>
                    <Smile size={14} className={styles.amenityIcon} />
                    <span className={styles.amenityText}>Çocuk Dostu Salon</span>
                  </div>
                  <div className={styles.amenityBadge}>
                    <Coffee size={14} className={styles.amenityIcon} />
                    <span className={styles.amenityText}>İçecek İkramı</span>
                  </div>
                  <div className={styles.amenityBadge}>
                    <CalendarCheck size={14} className={styles.amenityIcon} />
                    <span className={styles.amenityText}>Önceden Randevu Önerilir</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Directions Action */}
            <div className={styles.actionRow}>
              <Button
                variant="primary"
                size="md"
                href={business.address.googleMapsUrl}
                isExternal
                fullWidth
                icon={<Navigation size={16} />}
              >
                {t.location?.directionsBtn || 'Google Haritalar ile Yol Tarifi Al'}
              </Button>
            </div>
          </div>

          {/* Right Column: Fully Responsive Embedded Google Maps Container */}
          <div className={`${styles.mapCard} reveal-item`} style={{ '--stagger-delay': '120ms' }}>
            <iframe
              title="ThreeBrothers Bayan Kuaförü Google Haritalar Konumu"
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className={styles.mapIframe}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
