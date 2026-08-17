import React, { useState } from 'react';
import { MessageSquare, PhoneCall, Clock, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import styles from './Appointment.module.css';
import SectionHeading from '../../components/SectionHeading/SectionHeading';
import Button from '../../components/Button/Button';
import { business } from '../../data/business';
import { SERVICES_LIST } from '../../data/servicesData';
import { getPhoneCallUrl } from '../../utils/whatsapp';
import { useLanguage } from '../../context/LanguageContext';

export default function Appointment() {
  const { t } = useLanguage();

  const getLocalDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = getLocalDate();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: SERVICES_LIST[0]?.title || 'Bej Blonde & Sarı Saç Uzmanlığı',
    date: '',
    time: '11:00',
    note: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '13:00', '14:00', '15:00', '16:00', '17:00',
    '18:00', '19:00', '19:30'
  ];

  const validateForm = () => {
    const newErrors = {};
    const validation = t.appointment?.validation;

    if (!formData.name.trim()) {
      newErrors.name = validation?.nameRequired || 'Lütfen adınızı ve soyadınızı girin.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = validation?.nameMin || 'Ad soyad en az 2 karakter olmalıdır.';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = validation?.phoneRequired || 'Lütfen telefon numaranızı girin.';
    } else if (!/^[0-9+\s()-]{10,18}$/.test(formData.phone.trim())) {
      newErrors.phone = validation?.phoneInvalid || 'Lütfen geçerli bir telefon numarası girin.';
    }

    if (!formData.service) {
      newErrors.service = validation?.serviceRequired || 'Lütfen bir hizmet seçin.';
    }

    if (!formData.date) {
      newErrors.date = validation?.dateRequired || 'Lütfen tercih ettiğiniz tarihi seçin.';
    } else if (formData.date < today) {
      newErrors.date = validation?.datePast || 'Geçmiş bir tarih seçilemez.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsSubmitted(false);
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    if (e && e.preventDefault) {
      e.preventDefault();
    }

    if (!validateForm()) {
      return;
    }

    // Structured WhatsApp message
    const msgFn = typeof t.appointment?.whatsappMsg === 'function'
      ? t.appointment.whatsappMsg
      : ((d) => `Merhaba ThreeBrothers Bayan Kuaförü, randevu talebi oluşturmak istiyorum:\n\n• Ad Soyad: ${d.name}\n• Telefon: ${d.phone}\n• Hizmet: ${d.service}\n• Tercih Edilen Tarih: ${d.date}\n• Tercih Edilen Saat: ${d.time}${d.note ? `\n• Not: ${d.note}` : ''}`);

    const formattedMessage = msgFn({
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      service: formData.service,
      date: formData.date,
      time: formData.time,
      note: formData.note.trim()
    });

    const targetNumber = business.phone.primary.whatsappNumber || '905526856907';
    const waUrl = `https://wa.me/${targetNumber}?text=${encodeURIComponent(formattedMessage)}`;

    setIsSubmitted(true);

    // Reliable redirect across Mobile & Desktop browsers
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = waUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="appointment" className={`section ${styles.appointmentSection}`} aria-label={t.nav?.appointment || 'Randevu ve İletişim'}>
      <div className="container">
        <div className={styles.appointmentGrid}>
          {/* Left Column: Information & Salon Commitment */}
          <div className={`${styles.infoCol} reveal-item`}>
            <SectionHeading
              badge={t.appointment?.badge || '06 / RANDEVU & TALEP'}
              title={t.appointment?.title || 'Yeni Görünümünüz İçin İlk Adımı Atın.'}
              description={t.appointment?.description || 'İstediğiniz hizmeti ve size uygun zamanı belirleyerek randevu talebinizi iletin. Salonumuz en kısa sürede sizinle iletişime geçerek randevunuzu onaylayacaktır.'}
            />

            <div className={styles.assuranceList}>
              <div className={styles.assuranceItem}>
                <div className={styles.iconCircle}>
                  <Clock size={18} className={styles.icon} />
                </div>
                <div className={styles.assuranceText}>
                  <h4 className={styles.assuranceTitle}>{t.appointment?.hoursLabel || 'Çalışma Saatleri'}</h4>
                  <p className={styles.assuranceDesc}>
                    {t.appointment?.hoursSummary || business.openingHours.summaryText}
                  </p>
                </div>
              </div>

              <div className={styles.assuranceItem}>
                <div className={styles.iconCircle}>
                  <MessageSquare size={18} className={styles.icon} />
                </div>
                <div className={styles.assuranceText}>
                  <h4 className={styles.assuranceTitle}>{t.appointment?.whatsappLabel || 'WhatsApp ile Hızlı İletişim'}</h4>
                  <p className={styles.assuranceDesc}>
                    {t.appointment?.whatsappDesc || 'Talebiniz doğrudan WhatsApp mesajına dönüştürülerek stilistimize iletilir.'}
                  </p>
                </div>
              </div>

              <div className={styles.assuranceItem}>
                <div className={styles.iconCircle}>
                  <PhoneCall size={18} className={styles.icon} />
                </div>
                <div className={styles.assuranceText}>
                  <h4 className={styles.assuranceTitle}>{t.appointment?.phoneLabel || 'Doğrudan Telefon Hatları'}</h4>
                  <div className={styles.phonesList}>
                    <a href={getPhoneCallUrl(business.phone.primary.raw)} className={styles.phoneLink}>
                      {business.phone.primary.display}
                    </a>
                    <a href={getPhoneCallUrl(business.phone.secondary.raw)} className={styles.phoneLink}>
                      {business.phone.secondary.display}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Appointment Request Form */}
          <div className={`${styles.formCol} reveal-item`} style={{ '--stagger-delay': '120ms' }}>
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <h3 className={styles.formTitle}>{t.appointment?.formTitle || 'Randevu Talep Formu'}</h3>
                <p className={styles.formSubtitle}>
                  {t.appointment?.formSubtitle || 'Bilgilerinizi doldurarak WhatsApp üzerinden anında talep oluşturun:'}
                </p>
              </div>

              {isSubmitted && (
                <div className={styles.handoffAlert} role="alert">
                  <CheckCircle2 size={20} className={styles.alertSuccessIcon} />
                  <div>
                    <strong>{t.appointment?.handoffSuccess || 'Randevu talebiniz hazırlandı! Açılan WhatsApp ekranında mesajınızı göndererek salonumuzla iletişime geçebilirsiniz.'}</strong>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className={styles.form}>
                {/* Full Name */}
                <div className={styles.formGroup}>
                  <label htmlFor="name" className={styles.label}>
                    {t.appointment?.labels?.name || 'Adınız ve Soyadınız'} <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.appointment?.placeholders?.name || 'Örn: Ayşe Yılmaz'}
                    className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className={styles.errorText}>
                      <AlertCircle size={13} /> {errors.name}
                    </span>
                  )}
                </div>

                {/* Phone Number */}
                <div className={styles.formGroup}>
                  <label htmlFor="phone" className={styles.label}>
                    {t.appointment?.labels?.phone || 'Telefon Numaranız'} <span className={styles.required}>*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.appointment?.placeholders?.phone || 'Örn: 0552 685 69 07'}
                    className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                    aria-required="true"
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                  />
                  {errors.phone && (
                    <span id="phone-error" className={styles.errorText}>
                      <AlertCircle size={13} /> {errors.phone}
                    </span>
                  )}
                </div>

                {/* Service Selection */}
                <div className={styles.formGroup}>
                  <label htmlFor="service" className={styles.label}>
                    {t.appointment?.labels?.service || 'İstenen Hizmet'} <span className={styles.required}>*</span>
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={styles.select}
                  >
                    {SERVICES_LIST.map((s) => {
                      const loc = t.services?.items?.[s.id] || s;
                      return (
                        <option key={s.id} value={loc.title || s.title}>
                          {s.number}. {loc.title || s.title}
                        </option>
                      );
                    })}
                    <option value={t.appointment?.labels?.otherService || 'Diğer / Özel Danışmanlık'}>
                      {t.appointment?.labels?.otherService || 'Diğer / Özel Danışmanlık'}
                    </option>
                  </select>
                </div>

                {/* Date & Time Row */}
                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="date" className={styles.label}>
                      {t.appointment?.labels?.date || 'Tercih Edilen Tarih'} <span className={styles.required}>*</span>
                    </label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      min={today}
                      value={formData.date}
                      onChange={handleChange}
                      className={`${styles.input} ${errors.date ? styles.inputError : ''}`}
                      aria-required="true"
                    />
                    {errors.date && (
                      <span className={styles.errorText}>
                        <AlertCircle size={13} /> {errors.date}
                      </span>
                    )}
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="time" className={styles.label}>
                      {t.appointment?.labels?.time || 'Tercih Edilen Saat'}
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={styles.select}
                    >
                      {timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Optional Note */}
                <div className={styles.formGroup}>
                  <label htmlFor="note" className={styles.label}>
                    {t.appointment?.labels?.note || 'Not / Saçınız Hakkında Bilgi'}{' '}
                    <span className={styles.optional}>{t.appointment?.labels?.optional || '(İsteğe Bağlı)'}</span>
                  </label>
                  <textarea
                    id="note"
                    name="note"
                    rows="3"
                    value={formData.note}
                    onChange={handleChange}
                    placeholder={t.appointment?.placeholders?.note || 'Mevcut saç renginiz, Bej Blonde, saç kaynağı veya sorularınız...'}
                    className={styles.textarea}
                  />
                </div>

                {/* Honesty Helper Note */}
                <div className={styles.helperBox}>
                  <Info size={15} className={styles.helperIcon} />
                  <p className={styles.helperText}>
                    {t.appointment?.helperNote || 'Bu form bir randevu talebidir. Uygunluk, salonumuz tarafından WhatsApp veya telefon yoluyla teyit edilerek onaylanır.'}
                  </p>
                </div>

                {/* Submit Action */}
                <Button
                  type="submit"
                  variant="whatsapp"
                  size="lg"
                  fullWidth
                  icon={<MessageSquare size={18} />}
                  className={styles.submitBtn}
                >
                  {t.appointment?.submitBtn || 'WhatsApp ile Randevu Talebini İlet'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
