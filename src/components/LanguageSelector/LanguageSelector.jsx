import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import styles from './LanguageSelector.module.css';
import { useLanguage } from '../../context/LanguageContext';

export default function LanguageSelector({ variant = 'header', className = '' }) {
  const { currentLang, setLanguage, languages } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const handleSelect = (code) => {
    setLanguage(code);
    setIsOpen(false);
  };

  // FOOTER VARIANT (Inline pill list)
  if (variant === 'footer') {
    return (
      <div className={`${styles.footerSelector} ${className}`} role="group" aria-label="Dil Seçimi">
        {languages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            className={`${styles.footerLangBtn} ${currentLang === lang.code ? styles.footerActive : ''}`}
            onClick={() => setLanguage(lang.code)}
            aria-pressed={currentLang === lang.code}
          >
            <span className={styles.flag}>{lang.flag}</span>
            <span>{lang.code}</span>
          </button>
        ))}
      </div>
    );
  }

  // MOBILE DRAWER VARIANT
  if (variant === 'drawer') {
    return (
      <div className={`${styles.drawerSelector} ${className}`} role="group" aria-label="Dil Seçimi">
        {languages.map((lang) => (
          <button
            key={lang.code}
            type="button"
            className={`${styles.drawerLangBtn} ${currentLang === lang.code ? styles.drawerActive : ''}`}
            onClick={() => handleSelect(lang.code)}
            aria-pressed={currentLang === lang.code}
          >
            <span className={styles.flag}>{lang.flag}</span>
            <span className={styles.langName}>{lang.label}</span>
            <span className={styles.langCode}>({lang.code})</span>
            {currentLang === lang.code && <Check size={14} className={styles.checkIcon} />}
          </button>
        ))}
      </div>
    );
  }

  // DEFAULT HEADER DROPDOWN VARIANT
  return (
    <div className={`${styles.selectorWrapper} ${className}`} ref={dropdownRef}>
      <button
        type="button"
        className={`${styles.triggerBtn} ${isOpen ? styles.triggerOpen : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={`Dil Seçimi: ${currentLang}`}
      >
        <Globe size={15} className={styles.globeIcon} />
        <span className={styles.currentCode}>{currentLang}</span>
        <ChevronDown size={13} className={`${styles.chevron} ${isOpen ? styles.chevronRotated : ''}`} />
      </button>

      {isOpen && (
        <ul className={styles.dropdown} role="listbox" aria-label="Diller">
          {languages.map((lang) => (
            <li key={lang.code} role="option" aria-selected={currentLang === lang.code}>
              <button
                type="button"
                className={`${styles.optionBtn} ${currentLang === lang.code ? styles.optionActive : ''}`}
                onClick={() => handleSelect(lang.code)}
              >
                <span className={styles.flag}>{lang.flag}</span>
                <span className={styles.optionLabel}>{lang.label}</span>
                <span className={styles.optionCode}>{lang.code}</span>
                {currentLang === lang.code && <Check size={14} className={styles.checkIcon} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
