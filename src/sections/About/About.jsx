import React from 'react';
import { Sparkles, HeartHandshake, MapPin, CheckCircle2, PhoneCall, ArrowRight } from 'lucide-react';
import styles from './About.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ImageBlock from '../../components/ImageBlock/ImageBlock';
import { business } from '../../data/business';
import { useLanguage } from '../../context/LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className={`section ${styles.aboutSection}`} aria-label={t.nav?.about || 'Hakkımızda'}>
      <div className="container">
        <div className={styles.aboutGrid}>
          {/* Editorial Visual Column */}
          <div className={`${styles.visualCol} reveal-item`}>
            <div className={styles.imageFrame}>
              <ImageBlock
                src="/images/threebrothers/salon.jpg"
                label="Salon Fotoğraf Alanı"
                alt="ThreeBrothers Bayan Kuaförü Manavgat"
                aspectRatio="4 / 5"
                className={styles.aboutImage}
              />
              <div className={styles.floatingLocationTag}>
                <MapPin size={14} className={styles.pinIcon} />
                <span>{t.about?.locationBadge || 'Demokrasi Bulvarı · Manavgat'}</span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column */}
          <div className={`${styles.contentCol} reveal-item`} style={{ '--stagger-delay': '120ms' }}>
            <SectionHeading
              badge={t.about?.badge || '04 / SALON DENEYİMİ & HAKKIMIZDA'}
              title={t.about?.title || 'Özen ve İlgiyle Şekillenen Bir Salon Deneyimi'}
              className={styles.sectionHeading}
            />

            <div className={styles.narrative}>
              <p className={styles.leadParagraph}>
                {t.about?.lead}
              </p>
              <p className={styles.bodyParagraph}>
                {t.about?.body}
              </p>
            </div>

            {/* Experience Feature Pillars */}
            <div className={styles.valuesList}>
              <div className={styles.valueItem}>
                <div className={styles.valueIconBox}>
                  <Sparkles size={18} className={styles.valueIcon} />
                </div>
                <div className={styles.valueInfo}>
                  <h4 className={styles.valueTitle}>{t.about?.pillar1?.title}</h4>
                  <p className={styles.valueDesc}>
                    {t.about?.pillar1?.desc}
                  </p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueIconBox}>
                  <HeartHandshake size={18} className={styles.valueIcon} />
                </div>
                <div className={styles.valueInfo}>
                  <h4 className={styles.valueTitle}>{t.about?.pillar2?.title}</h4>
                  <p className={styles.valueDesc}>
                    {t.about?.pillar2?.desc}
                  </p>
                </div>
              </div>

              <div className={styles.valueItem}>
                <div className={styles.valueIconBox}>
                  <CheckCircle2 size={18} className={styles.valueIcon} />
                </div>
                <div className={styles.valueInfo}>
                  <h4 className={styles.valueTitle}>{t.about?.pillar3?.title}</h4>
                  <p className={styles.valueDesc}>
                    {t.about?.pillar3?.desc}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Location & Schedule Banner inspired by manavgatberber.com */}
        <div className={`${styles.quickInfoBanner} reveal-item`} style={{ '--stagger-delay': '180ms' }}>
          <div className={styles.quickInfoCard}>
            <div className={styles.quickIconCircle}>
              <MapPin size={22} className={styles.quickIcon} />
            </div>
            <div className={styles.quickDetails}>
              <h4 className={styles.quickTitle}>{t.about?.quickLocationTitle || 'NEREDEYİZ?'}</h4>
              <p className={styles.quickTextPrimary}>{t.about?.quickLocationLine1 || 'Bahçelievler Mah. Demokrasi Blv. No:8'}</p>
              <p className={styles.quickTextSecondary}>{t.about?.quickLocationLine2 || '07600, Manavgat / Antalya'}</p>
              <a href="#location" className={styles.quickLink}>
                <span>{t.about?.quickLocationBtn || 'Detaylı İletişim ve Harita'}</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>

          <div className={styles.quickInfoCard}>
            <div className={styles.quickIconCircle}>
              <PhoneCall size={22} className={styles.quickIcon} />
            </div>
            <div className={styles.quickDetails}>
              <h4 className={styles.quickTitle}>{business.phone.primary.display}</h4>
              <p className={styles.quickTextPrimary}>{t.about?.quickHoursLine || 'Salı – Pazar: 08:30 – 20:30'}</p>
              <p className={styles.quickTextSecondary}>{t.about?.quickHoursClosed || 'Pazartesi Kapalı'}</p>
              <a href={`tel:${business.phone.primary.raw}`} className={styles.quickLink}>
                <span>{t.about?.quickCallBtn || 'Hemen Ara'}</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
