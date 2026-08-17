import React from 'react';
import styles from './Services.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import ServicesList from '../../components/ServicesList/ServicesList';
import { useLanguage } from '../../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className={`section ${styles.servicesSection}`} aria-label={t.nav?.services || 'Hizmetlerimiz'}>
      <div className="container">
        {/* Section Heading */}
        <div className="reveal-item">
          <SectionHeading
            badge={t.services?.badge || '02 / HİZMETLERİMİZ'}
            title={t.services?.title || 'Size Uygun Bir Stil, Size Özel Bir Dokunuş.'}
            description={t.services?.description || 'Saç sağlığını koruyarak en son renklendirme trendlerini uygulayan ayrıcalıklı salon hizmetlerimiz.'}
            align="center"
          />
        </div>

        {/* Tailored Salon Services List Card */}
        <div className={`${styles.servicesListWrapper} reveal-item`} style={{ '--stagger-delay': '80ms' }}>
          <ServicesList />
        </div>
      </div>
    </section>
  );
}
