import React, { useEffect, useRef } from 'react';
import { MessageSquare, MapPin, Star, ShieldCheck, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import styles from './Hero.module.css';
import Button from '../../components/Button/Button';
import ImageBlock from '../../components/ImageBlock/ImageBlock';
import { business } from '../../data/business';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Hero() {
  const { t } = useLanguage();
  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headlineRef = useRef(null);
  const subtitleRef = useRef(null);
  const actionsRef = useRef(null);
  const trustRef = useRef(null);
  const visualRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        visualRef.current,
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1 },
        0.1
      )
      .fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.25
      )
      .fromTo(
        headlineRef.current,
        { opacity: 0, y: 25 },
        { opacity: 1, y: 0, duration: 0.9 },
        0.35
      )
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.5
      )
      .fromTo(
        actionsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8 },
        0.65
      )
      .fromTo(
        trustRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.8
      )
      .fromTo(
        scrollCueRef.current,
        { opacity: 0, y: -10 },
        { opacity: 0.7, y: 0, duration: 0.6 },
        1.0
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className={styles.heroSection} aria-label={t.nav?.hero || 'Giriş'}>
      {/* Background Ambient Glow */}
      <div className={styles.ambientGlow} aria-hidden="true" />

      <div className={`container ${styles.heroGrid}`}>
        {/* Left Column: Typographic & Conversion Content */}
        <div className={styles.heroContent}>
          {/* Eyebrow / Regional Context */}
          <div ref={eyebrowRef} className={styles.eyebrowBadge}>
            <MapPin size={13} className={styles.pinIcon} aria-hidden="true" />
            <span>{t.hero?.eyebrow || 'MANAVGAT · ANTALYA'}</span>
          </div>

          {/* Primary Editorial Headline */}
          <h1 ref={headlineRef} className={styles.heroTitle}>
            {t.hero?.titleLine1} <br />
            <span className={styles.italicAccent}>{t.hero?.titleAccent}</span>{' '}
            {t.hero?.titleLine2}
          </h1>

          {/* Supporting Text */}
          <p ref={subtitleRef} className={styles.heroSubtitle}>
            {t.hero?.subtitle}
          </p>

          {/* Dual Action CTAs inspired by reference site */}
          <div ref={actionsRef} className={styles.heroActions}>
            <Button
              variant="whatsapp"
              size="lg"
              href={getWhatsAppUrl("Merhaba ThreeBrothers, web siteniz üzerinden randevu almak istiyorum.")}
              isExternal
              icon={<MessageSquare size={18} aria-hidden="true" />}
              className={styles.primaryCtaBtn}
            >
              {t.hero?.appointmentBtn || t.actions?.bookAppointment || business.actions.primaryCta.label}
            </Button>

            <Button
              variant="secondary"
              size="lg"
              href="#reviews"
              icon={<Star size={16} fill="var(--color-accent)" className={styles.btnStarIcon} aria-hidden="true" />}
              className={styles.reviewsCtaBtn}
            >
              {t.hero?.reviewsBtn || 'MÜŞTERİ YORUMLARI (5.0 ★)'}
            </Button>
          </div>

          {/* Verified Google Trust Indicator */}
          <div ref={trustRef} className={styles.trustIndicator} role="region" aria-label="Google Puanı">
            <div className={styles.starsGroup} aria-label="5 / 5 Yıldız">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={15} fill="var(--color-accent)" className={styles.starIcon} />
              ))}
            </div>
            <div className={styles.trustTextWrapper}>
              <span className={styles.trustCount}>{t.hero?.ratingText || '5.0 · 118 Google Değerlendirmesi'}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Frame */}
        <div ref={visualRef} className={styles.heroVisualCol}>
          <div className={styles.visualFrame}>
            <ImageBlock
              src="/images/threebrothers/hero.jpg"
              label="Salon Fotoğraf Alanı"
              alt="ThreeBrothers Bayan Kuaförü Manavgat"
              aspectRatio="4 / 5"
              lazy={false}
              className={styles.heroImage}
            />

            {/* Editorial Floating Info Card */}
            <div className={styles.floatingCard} aria-hidden="true">
              <div className={styles.cardIconCircle}>
                <Sparkles size={16} className={styles.cardIcon} />
              </div>
              <div className={styles.cardText}>
                <span className={styles.cardTitle}>{t.hero?.floatingBadgeTitle || 'Bayan Kuaförü'}</span>
                <span className={styles.cardSubtitle}>{t.hero?.floatingBadgeSubtitle || 'Demokrasi Bulvarı · Manavgat'}</span>
              </div>
            </div>

            {/* Factual Rating Floating Tag */}
            <div className={styles.floatingRatingTag} aria-hidden="true">
              <ShieldCheck size={14} className={styles.shieldIcon} />
              <span>{t.hero?.floatingTrustTag || '5.0 · 118 Google Değerlendirmesi'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Minimalist Scroll Cue */}
      <div ref={scrollCueRef} className={styles.scrollCue} aria-hidden="true">
        <a href="#portfolio" className={styles.scrollCueLink}>
          <span className={styles.scrollText}>{t.hero?.scrollCue || 'Keşfet'}</span>
          <span className={styles.scrollLine} />
        </a>
      </div>
    </section>
  );
}
