import React from 'react';
import { ArrowUp, MapPin, Phone, Clock, Instagram, Facebook, Star } from 'lucide-react';
import styles from './Footer.module.css';
import LanguageSelector from '../../components/LanguageSelector/LanguageSelector';
import { business } from '../../data/business';
import { getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: t.nav?.hero || 'Ana Sayfa', href: '#hero' },
    { label: t.nav?.portfolio || 'Çalışmalar', href: '#portfolio' },
    { label: t.nav?.services || 'Hizmetler', href: '#services' },
    { label: t.nav?.reviews || 'Yorumlar', href: '#reviews' },
    { label: t.nav?.about || 'Hakkımızda', href: '#about' },
    { label: t.nav?.faq || 'SSS', href: '#faq' },
    { label: t.nav?.appointment || 'Randevu', href: '#appointment' },
    { label: t.nav?.location || 'İletişim & Konum', href: '#location' }
  ];

  return (
    <footer className={styles.footer} role="contentinfo" aria-label="Site Alt Bilgisi">
      <div className="container">
        {/* Main Clean Footer Grid */}
        <div className={styles.footerGrid}>
          {/* Brand & Reputation Column */}
          <div className={styles.brandCol}>
            <a href="#hero" className={styles.brandLink} aria-label="ThreeBrothers Ana Sayfa">
              <span className={styles.brandName}>{t.brandName || business.name}</span>
              <span className={styles.brandSubtitle}>{t.brandSubtitle || 'Bayan Kuaförü · Manavgat'}</span>
            </a>

            <div className={styles.googleRatingBadge}>
              <div className={styles.starsRow} aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={13} fill="var(--color-accent)" className={styles.starIcon} />
                ))}
              </div>
              <span className={styles.ratingText}>5.0 · 118 Google Değerlendirmesi</span>
            </div>

            {/* Social Icons */}
            <div className={styles.socialRow}>
              <a
                href={business.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="ThreeBrothers Instagram"
                title="Instagram: @threebrotherrrs"
              >
                <Instagram size={17} />
              </a>
              <a
                href={business.social.facebook.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIconBtn}
                aria-label="ThreeBrothers Facebook"
                title="Facebook: ThreeBrothers Manavgat"
              >
                <Facebook size={17} />
              </a>
            </div>
          </div>

          {/* Clean Navigation Links */}
          <div className={styles.navCol}>
            <span className={styles.colHeader}>{t.footer?.quickLinks || 'Hızlı Bağlantılar'}</span>
            <ul className={styles.navGridList}>
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={styles.navItemLink}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact & Working Hours */}
          <div className={styles.contactCol}>
            <span className={styles.colHeader}>{t.footer?.contactHeading || 'İletişim & Saatler'}</span>
            
            <div className={styles.contactList}>
              <div className={styles.contactItem}>
                <MapPin size={15} className={styles.itemIcon} />
                <span className={styles.itemText}>{business.address.full}</span>
              </div>

              <div className={styles.contactItem}>
                <Phone size={15} className={styles.itemIcon} />
                <div className={styles.phoneGroup}>
                  <a href={getPhoneCallUrl(business.phone.primary.raw)} className={styles.phoneLink}>
                    {business.phone.primary.display}
                  </a>
                  <span className={styles.phoneSep}>·</span>
                  <a href={getPhoneCallUrl(business.phone.secondary.raw)} className={styles.phoneLink}>
                    {business.phone.secondary.display}
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <Clock size={15} className={styles.itemIcon} />
                <span className={styles.itemText}>{business.openingHours.summaryText}</span>
              </div>
            </div>

            {/* Language Selection */}
            <div className={styles.langSelectorWrap}>
              <LanguageSelector variant="footer" />
            </div>
          </div>
        </div>

        {/* Minimal Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyrightText}>
            © {new Date().getFullYear()} {business.name}. Tüm hakları saklıdır. Manavgat / Antalya
          </p>

          <button
            type="button"
            className={styles.backToTopBtn}
            onClick={scrollToTop}
            aria-label={t.actions?.backToTop || 'Sayfa Başına Dön'}
          >
            <span>{t.actions?.backToTop || 'Yukarı Çık'}</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
