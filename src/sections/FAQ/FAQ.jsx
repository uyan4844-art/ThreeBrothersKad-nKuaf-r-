import React, { useState } from 'react';
import { Plus, Minus, HelpCircle, MessageSquare } from 'lucide-react';
import styles from './FAQ.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { getWhatsAppUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function FAQ() {
  const { t } = useLanguage();
  // All accordion items are collapsed by default as requested
  const [openIndex, setOpenIndex] = useState(null);

  const faqItems = t.faq?.items || [
    {
      q: 'Randevu almam gerekiyor mu?',
      a: 'Evet, önceden randevu alınması önerilir.'
    },
    {
      q: 'Kredi kartı ve banka kartı geçerli mi?',
      a: 'Evet, kredi kartı ve banka kartı geçerlidir.'
    },
    {
      q: 'Çocukla gelebilir miyim?',
      a: 'Evet, salonumuz çocuk dostudur.'
    },
    {
      q: 'İçecek ikramınız bulunuyor mu?',
      a: 'Evet, içecek ikramı bulunmaktadır.'
    },
    {
      q: 'Öne çıkan renklendirme ve saç uygulamalarınız nelerdir?',
      a: 'Bej Blonde, Bej Kumral Işıltısı, BrushLight, Ombre, yıpranmış saç kurtarma ve saç kaynağı öne çıkan uygulamalarımızdır.'
    },
    {
      q: 'Çalışma günleriniz ve saatleriniz nedir?',
      a: 'Pazartesi günleri kapalıyız. Salı – Pazar günleri 08:30 – 20:30 saatleri arasında hizmet vermekteyiz.'
    }
  ];

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className={`section ${styles.faqSection}`} aria-label={t.faq?.badge || 'Sıkça Sorulan Sorular'}>
      <div className="container">
        {/* Section Heading */}
        <div className="reveal-item">
          <SectionHeading
            badge={t.faq?.badge || '05 / SIKÇA SORULAN SORULAR'}
            title={t.faq?.title || 'Merak Edilenler & Salon Bilgileri'}
            description={t.faq?.description || 'ThreeBrothers Bayan Kuaförü hakkında en çok sorulan sorular ve doğrulanmış salon detayları.'}
          />
        </div>

        {/* FAQ Accordion Grid */}
        <div className={styles.faqWrapper}>
          <div className={styles.faqList} role="region" aria-label="Soru ve Cevaplar">
            {faqItems.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`${styles.faqItem} ${isOpen ? styles.itemOpen : ''} reveal-item`}
                  style={{ '--stagger-delay': `${(idx + 1) * 70}ms` }}
                >
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-question-${idx}`}
                  >
                    <span className={styles.questionText}>{item.q}</span>
                    <div className={styles.iconCircle} aria-hidden="true">
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>

                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    className={`${styles.faqAnswer} ${isOpen ? styles.answerOpen : ''}`}
                  >
                    <div className={styles.answerInner}>
                      <p className={styles.answerText}>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Support Callout */}
          <div className={`${styles.supportBox} reveal-item`}>
            <div className={styles.supportIconCircle}>
              <HelpCircle size={24} className={styles.supportIcon} />
            </div>
            <h3 className={styles.supportTitle}>
              {t.faq?.supportTitle || 'Başka bir sorunuz mu var?'}
            </h3>
            <p className={styles.supportSubtitle}>
              {t.faq?.supportSubtitle || 'WhatsApp üzerinden bizimle iletişime geçebilirsiniz.'}
            </p>
            <Button
              variant="whatsapp"
              size="md"
              href={getWhatsAppUrl("Merhaba ThreeBrothers, hizmetler ve randevu hakkında bir sorum vardı.")}
              isExternal
              icon={<MessageSquare size={16} />}
              className={styles.supportBtn}
            >
              {t.faq?.supportBtn || "WhatsApp'tan Danışın"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
