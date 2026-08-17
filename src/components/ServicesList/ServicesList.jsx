import React, { useState } from 'react';
import { Sparkles, Scissors, Crown, Flame, Heart, ChevronDown, ChevronUp, MessageSquare } from 'lucide-react';
import styles from './ServicesList.module.css';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function ServicesList() {
  const { t } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  // Öne Çıkan Ana Hizmet Grupları ve Alt Detayları
  const mainServices = [
    {
      icon: Sparkles,
      title: t.services?.menuItem1 || "RENKLENDİRME & BALYAJ / OMBRE",
      subItems: t.services?.subList1 || [
        "Bej Blonde & Sarı Saç Uzmanlığı",
        "Bej Kumral Işıltısı & BrushLight",
        "Doğal Geçişli Ombre & Sombre",
        "Saça Işıltı Atma & Balyaj",
        "Dip & Bütün Boya"
      ]
    },
    {
      icon: Crown,
      title: t.services?.menuItem2 || "GELİN BAŞI & MAKYAJ HİZMETLERİ",
      subItems: t.services?.subList2 || [
        "Gelin Başı & Nikah Saçı Tasarımı",
        "Nişan & Kına Saçı",
        "Porselen & Gece Makyajı",
        "Özel Gün Topuz Tasarımı"
      ]
    },
    {
      icon: Scissors,
      title: t.services?.menuItem3 || "SAÇ KESİMİ, FÖN & DÜZLEŞTİRME",
      subItems: t.services?.subList3 || [
        "Modern Katlı Kesim",
        "Yüz Hatlarına Uygun Tasarım",
        "Hacimli Fön & Kırık Fön",
        "Kalıcı Saç Düzleştirme",
        "Çocuk Saç Kesimi"
      ]
    },
    {
      icon: Flame,
      title: t.services?.menuItem4 || "KERATİN TEDAVİLERİ & SAÇ BAKIMI",
      subItems: t.services?.subList4 || [
        "Yıpranmış Saç Kurtarma Terapisi",
        "Yoğun Keratin Botoks",
        "Saç Oluşumunu Destekleme Bakımı",
        "İpeksi Parlaklık Bakımı"
      ]
    },
    {
      icon: Heart,
      title: t.services?.menuItem5 || "SAÇ KAYNAKLAMA, ÖRGÜ & RASTA",
      subItems: t.services?.subList5 || [
        "Doğal Mikro Saç Kaynağı",
        "Boncuk Kaynak",
        "Görünmez Hacim Kaynağı",
        "Özel Örgü & Rasta Tasarımları"
      ]
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const generalWhatsAppUrl = getWhatsAppUrl(
    "Merhaba ThreeBrothers, hizmetleriniz ve randevu detayları hakkında bilgi almak istiyorum."
  );

  return (
    <div className={styles.servicesListCard}>
      {/* Başlık ve Çizgi */}
      <h2 className={styles.menuTitle}>
        {t.services?.menuTitle || "HİZMETLERİMİZ"}
      </h2>
      <div className={styles.dividerLine} aria-hidden="true" />

      {/* Ana Hizmet Satırları (Açılır-Kapanır Akordeon Yapısı) */}
      <div className={styles.listContainer} role="region" aria-label="Hizmet Kategorileri">
        {mainServices.map((item, index) => {
          const Icon = item.icon;
          const isOpen = openIndex === index;
          const groupWhatsAppUrl = getWhatsAppUrl(
            `Merhaba ThreeBrothers, "${item.title}" hizmetiniz ve detayları hakkında bilgi almak istiyorum.`
          );

          return (
            <div
              key={index}
              className={`${styles.serviceAccordionItem} ${isOpen ? styles.itemActive : ''}`}
            >
              {/* Hizmet Başlık Satırı */}
              <button
                type="button"
                className={styles.serviceHeaderBtn}
                onClick={() => toggleAccordion(index)}
                aria-expanded={isOpen}
                aria-controls={`service-subpanel-${index}`}
                id={`service-header-${index}`}
              >
                <div className={styles.headerLeft}>
                  <Icon className={styles.serviceIcon} aria-hidden="true" />
                  <span className={styles.serviceTitle}>
                    {item.title}
                  </span>
                </div>
                <div className={styles.chevronWrapper} aria-hidden="true">
                  {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
              </button>

              {/* Açılır Alt Hizmet Paneli */}
              <div
                id={`service-subpanel-${index}`}
                role="region"
                aria-labelledby={`service-header-${index}`}
                className={`${styles.subPanel} ${isOpen ? styles.subPanelOpen : ''}`}
              >
                <div className={styles.subPanelInner}>
                  <ul className={styles.subItemsList}>
                    {item.subItems.map((sub, sIdx) => (
                      <li key={sIdx} className={styles.subItemRow}>
                        <span className={styles.subBullet} aria-hidden="true">✦</span>
                        <span className={styles.subItemText}>{sub}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={groupWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inquireSubBtn}
                    aria-label={`${item.title} - ${t.services?.inquireSub || "WhatsApp ile Detay Sor"}`}
                  >
                    <MessageSquare size={13} />
                    <span>{t.services?.inquireSub || "WhatsApp ile Detay Sor"} →</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Alt Hizmet Detayları (Diğer Tüm Liste) */}
      <p className={styles.subtext}>
        {t.services?.menuSubtext || "Saça ışıltı atma, Kıvırcık saç & Perma, Topuz tasarımı, Saç oluşumunu destekleme, Çocuk saç kesimi, Ağda ve çok daha fazlası..."}
      </p>

      {/* Randevu / İletişim Butonu (Doğrudan WhatsApp'a Yönlendirir) */}
      <a
        href={generalWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.detailButton}
        aria-label={`${t.services?.askDetailBtn || "DETAY SOR / RANDEVU AL"} - WhatsApp`}
      >
        {t.services?.askDetailBtn || "DETAY SOR / RANDEVU AL"}
      </a>
    </div>
  );
}
