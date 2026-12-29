import React from 'react';
import Link from 'next/link';
import styles from '@/app/auth.module.css';

/**
 * Shared warm haldi-silk backdrop, lotus & mandala side ornaments, temple frame,
 * and clickable brand lockup for standalone authentication routes.
 */
export function AuthBackdrop() {
  return (
    <>
      <div className={styles.templeFrame} aria-hidden="true" />

      <img
        src="/images/varaghi/mandala-watermark.png"
        alt=""
        className={`${styles.sideMandala} ${styles.sideMandalaLeft}`}
        aria-hidden="true"
      />
      <img
        src="/images/varaghi/mandala-watermark.png"
        alt=""
        className={`${styles.sideMandala} ${styles.sideMandalaRight}`}
        aria-hidden="true"
      />

      <img
        src="/images/varaghi/motifs/lotus-ornament.svg"
        alt=""
        className={`${styles.lotusBloom} ${styles.lotusBloomLeft}`}
        aria-hidden="true"
      />
      <img
        src="/images/varaghi/motifs/lotus-ornament.svg"
        alt=""
        className={`${styles.lotusBloom} ${styles.lotusBloomRight}`}
        aria-hidden="true"
      />

      <img
        src="/images/varaghi/gold-corner.png"
        alt=""
        className={`${styles.goldCorner} ${styles.goldCornerTL}`}
        aria-hidden="true"
      />
      <img
        src="/images/varaghi/gold-corner.png"
        alt=""
        className={`${styles.goldCorner} ${styles.goldCornerTR}`}
        aria-hidden="true"
      />
      <img
        src="/images/varaghi/gold-corner.png"
        alt=""
        className={`${styles.goldCorner} ${styles.goldCornerBL}`}
        aria-hidden="true"
      />
      <img
        src="/images/varaghi/gold-corner.png"
        alt=""
        className={`${styles.goldCorner} ${styles.goldCornerBR}`}
        aria-hidden="true"
      />

      <Link href="/" className={styles.authBrandLink} aria-label="Varaghi Matrimony Home">
        <img src="/logo.png" alt="Varaghi Matrimony" className={styles.authBrandLogo} />
        <div className={styles.authBrandTextWrap}>
          <span className={styles.authBrandName}>VARAGHI MATRIMONY</span>
          <img
            src="/images/varaghi/gold-divider.svg"
            alt=""
            aria-hidden="true"
            className={styles.authBrandDivider}
          />
          <span className={styles.authBrandTagline}>ஸ்ரீ வாராஹி திருமண தகவல் மையம்</span>
        </div>
      </Link>
    </>
  );
}
