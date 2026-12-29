import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Sparkles,
} from 'lucide-react';
import styles from './contact.module.css';
import { SITE_CONTACT } from '@/lib/siteContact';

export const metadata = {
  title: 'Contact Us | Varaghi Matrimony | ஸ்ரீ வாராஹி திருமண தகவல் மையம்',
  description: `Contact Sri Varaghi Matrimony in ${SITE_CONTACT.officeCity}: ${SITE_CONTACT.officeAddress}. Helpline: ${SITE_CONTACT.phoneDisplay}.`,
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <header className={styles.hero}>
          <span className={styles.kicker}>
            <Sparkles size={14} aria-hidden="true" />
            <span>நேரடி அலுவலகத் தொடர்பு &bull; {SITE_CONTACT.officeCityTamil}</span>
          </span>
          <h1 className={styles.title}>Contact Varaghi Matrimony</h1>
          <p className={styles.subtitle}>
            ஸ்ரீ வாராஹி திருமண தகவல் மையம் &mdash; வரன் பதிவு, ஜாதகப் பொருத்தம் மற்றும் உறுப்பினர்
            திட்டங்கள் குறித்த அனைத்து விவரங்களுக்கும் எங்கள் வேலூர் அலுவலகத்தை நேரிலோ தொலைபேசி
            வாயிலாகவோ தொடர்பு கொள்ளலாம்.
          </p>
        </header>

        <section className={styles.cardGrid} aria-label="Office Contact Details">
          <div className={styles.officeCard}>
            <div>
              <span className={styles.kicker}>Head Office Address</span>
              <h2 className={styles.cardHeading}>வேலூர் தலைமை அலுவலகம்</h2>
              <p className={styles.cardSub}>
                குடும்பத்தினருடன் நேரில் வருகை தந்து வரன் விவரங்களைப் பார்வையிடவும் ஆலோசனை பெறவும்:
              </p>

              <div className={styles.detailsList}>
                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>
                    <MapPin size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <span className={styles.detailLabel}>Office Address</span>
                    <div className={styles.detailValue}>{SITE_CONTACT.officeAddress}</div>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>
                    <Phone size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <span className={styles.detailLabel}>Helpline &amp; WhatsApp</span>
                    <div className={styles.detailValue}>
                      <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
                    </div>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>
                    <Mail size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <span className={styles.detailLabel}>Email Support</span>
                    <div className={styles.detailValue}>
                      <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
                    </div>
                  </div>
                </div>

                <div className={styles.detailItem}>
                  <span className={styles.detailIcon}>
                    <Clock size={19} aria-hidden="true" />
                  </span>
                  <div>
                    <span className={styles.detailLabel}>Office Hours</span>
                    <div className={styles.detailValue}>{SITE_CONTACT.officeHoursTa}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className={styles.actionCard}>
            <div>
              <h2 className={styles.actionTitle}>உடனடி உதவி வேண்டுமா?</h2>
              <p className={styles.actionDesc}>
                எங்கள் திருமண ஆலோசகர்களுடன் நேரடியாகப் பேச, வாட்ஸ்அப் மூலம் செய்தி அனுப்ப, அல்லது
                வேலூர் அலுவலக வழிகாட்டுதலைப் பெற கீழே உள்ள பொத்தான்களைப் பயன்படுத்தவும்.
              </p>

              <div className={styles.actionButtons}>
                <a href={SITE_CONTACT.phoneHref} className={styles.btnCall}>
                  <PhoneCall size={17} aria-hidden="true" />
                  <span>Call {SITE_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={SITE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnWhatsapp}
                >
                  <MessageCircle size={17} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={SITE_CONTACT.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.btnDirections}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  <span>Open Address in Google Maps</span>
                </a>
                <Link href="/register" className={styles.btnDirections}>
                  <span>Register Free Profile</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className={styles.blessing}>
              &ldquo;மங்கல வாழ்க்கை மலர ஸ்ரீ வாராஹி அம்மன் அருள் துணை நிற்கட்டும்&rdquo;
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}
