import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Menu, X, Phone, MessageSquare, Instagram } from 'lucide-react';
import styles from './Header.module.css';
import Button from '../Button/Button';
import LanguageSelector from '../LanguageSelector/LanguageSelector';
import { business } from '../../data/business';
import { getWhatsAppUrl, getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Header() {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const toggleBtnRef = useRef(null);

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

  // Scroll detection for backdrop blur and height transition
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle Escape when mobile menu is open
  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    if (toggleBtnRef.current) {
      toggleBtnRef.current.focus();
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isMobileMenuOpen) {
        closeMobileMenu();
      }
    };

    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen, closeMobileMenu]);

  return (
    <header
      className={`${styles.header} ${isScrolled ? styles.headerScrolled : ''}`}
      role="banner"
    >
      <div className={`container ${styles.headerContainer}`}>
        {/* Brand Wordmark */}
        <a href="#hero" className={styles.brand} aria-label="ThreeBrothers Bayan Kuaförü Ana Sayfa">
          <span className={styles.brandWordmark}>{t.brandName || business.name}</span>
          <span className={styles.brandSubtitle}>{t.brandSubtitle || business.subtitle}</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav} aria-label="Ana Menü">
          <ul className={styles.navList}>
            {navLinks.map((link) => (
              <li key={link.href} className={styles.navItem}>
                <a href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className={styles.desktopActions}>
          <a
            href={business.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialHeaderLink}
            aria-label="ThreeBrothers Instagram Profilini Ziyaret Et"
            title="Instagram: @threebrotherrrs"
          >
            <Instagram size={17} />
          </a>

          <LanguageSelector variant="header" />

          <a
            href={getPhoneCallUrl()}
            className={styles.phoneLink}
            aria-label={`Bizi arayın: ${business.phone.display}`}
          >
            <Phone size={15} className={styles.phoneIcon} />
            <span>{business.phone.display}</span>
          </a>

          <Button
            variant="primary"
            size="sm"
            href={getWhatsAppUrl()}
            isExternal
            icon={<MessageSquare size={15} />}
          >
            {t.actions?.bookAppointment || 'Randevu Al'}
          </Button>
        </div>

        {/* Mobile Actions: Social + Language Selector + Menu Toggle */}
        <div className={styles.mobileActionsWrapper}>
          <a
            href={business.social.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mobileSocialLink}
            aria-label="Instagram: @threebrotherrrs"
          >
            <Instagram size={18} />
          </a>

          <LanguageSelector variant="header" className={styles.mobileLangBtn} />

          <button
            ref={toggleBtnRef}
            type="button"
            className={styles.mobileMenuToggle}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={isMobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      <div
        id="mobile-navigation-drawer"
        ref={mobileMenuRef}
        className={`${styles.mobileDrawer} ${isMobileMenuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className={styles.drawerBackdrop} onClick={closeMobileMenu} />

        <div className={styles.drawerContent}>
          <div className={styles.drawerHeader}>
            <div className={styles.drawerBrand}>
              <span className={styles.drawerBrandName}>{t.brandName || business.name}</span>
              <span className={styles.drawerBrandSubtitle}>{t.brandSubtitle || business.subtitle}</span>
            </div>
            <button
              type="button"
              className={styles.drawerCloseButton}
              onClick={closeMobileMenu}
              aria-label="Menüyü kapat"
            >
              <X size={24} />
            </button>
          </div>

          <nav className={styles.drawerNav} aria-label="Mobil Menü">
            <ul className={styles.drawerNavList}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={styles.drawerNavLink}
                    onClick={closeMobileMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.drawerFooter}>
            <div className={styles.drawerSocialRow}>
              <a
                href={business.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.drawerSocialItem}
              >
                <Instagram size={18} />
                <span>Instagram @threebrotherrrs</span>
              </a>
            </div>

            <div className={styles.drawerLangSection}>
              <span className={styles.drawerSectionLabel}>{t.footer?.languageHeading || 'Dil Seçimi'}</span>
              <LanguageSelector variant="drawer" />
            </div>

            <div className={styles.drawerContact}>
              <span className={styles.drawerHours}>{business.openingHours.summaryText}</span>
              <a href={getPhoneCallUrl()} className={styles.drawerPhone}>
                <Phone size={16} />
                <span>{business.phone.display}</span>
              </a>
            </div>

            <Button
              variant="whatsapp"
              size="lg"
              fullWidth
              href={getWhatsAppUrl()}
              isExternal
              icon={<MessageSquare size={18} />}
            >
              {t.actions?.bookAppointment || 'WhatsApp ile Randevu Al'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
