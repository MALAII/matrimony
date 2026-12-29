"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BookUser,
  CalendarClock,
  Clock,
  Crown,
  Gem,
  Languages,
  Mail,
  MapPin,
  MessageCircle,
  Search,
  UserRoundPlus,
  Check,
  HeartHandshake,
  Lock,
  Phone,
  PhoneCall,
  ScrollText,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from "lucide-react";
import styles from "./home-landing-design.module.css";
import { SITE_CONTACT } from "@/lib/siteContact";

const languages = ["தமிழ்", "తెలుగు", "ಕನ್ನಡ", "മലയാളം"];

const bottomFeatures = [
  {
    Icon: ShieldCheck,
    title: "100% சரிபார்க்கப்பட்ட வரன்கள்",
    tamilTitle: "Verified Family Profiles",
    text: "குடும்பப் பின்னணியுடன் உண்மைத்தன்மை உறுதி செய்யப்பட்ட நம்பகமான வரன்கள்.",
  },
  {
    Icon: Lock,
    title: "பாதுகாப்பான தொலைபேசி எண்கள்",
    tamilTitle: "Strict Contact Privacy",
    text: "மணமக்களின் தொலைபேசி எண்கள் எப்போதும் பாதுகாப்பாகவும் ரகசியமாகவும் காக்கப்படும்.",
  },
  {
    Icon: HeartHandshake,
    title: "பாரம்பரிய ஜாதக முறை",
    tamilTitle: "Vedic Horoscope & Tradition",
    text: "ராசி, நட்சத்திரம், லக்னம் மற்றும் பாரம்பரிய கலாச்சார விழுமியங்களுக்கு மதிப்பளிக்கும் சேவை.",
  },
  {
    Icon: PhoneCall,
    title: "நேரடி அலுவலக வழிகாட்டுதல்",
    tamilTitle: "Vellore Head Office Support",
    text: "வேலூர் அலுவலகத்தின் கனிவான ஆலோசனை மற்றும் குடும்ப வழிகாட்டுதல்.",
  },
];

const facts = [
  { Icon: ShieldCheck, value: "100%", label: "சரிபார்க்கப்பட்ட வரன்கள்" },
  { Icon: UsersRound, value: "50+", label: "தென்னிந்திய சமூகங்கள்" },
  { Icon: Languages, value: "4", label: "மொழிகள் (தமிழ், தெலுங்கு, கன்னடம், மலையாளம்)" },
  { Icon: PhoneCall, value: SITE_CONTACT.officeCity, label: `தலைமை அலுவலகம் • ${SITE_CONTACT.phoneShort}` },
];

const features = [
  {
    Icon: Lock,
    title: "முழுமையான தனியுரிமை & பாதுகாப்பு",
    text: "மணமக்கள் மற்றும் குடும்பத்தாரின் தொலைபேசி எண்கள் பொதுவெளியில் காட்டப்படாது; பாதுகாப்பான முறையிலேயே பகிரப்படும்.",
  },
  {
    Icon: BookUser,
    title: "முழு பயோடேட்டா விவரங்கள்",
    text: "கல்வி, உத்தியோகம், வருமானம், பூர்வீகம் மற்றும் உடன்பிறந்தோர் விவரங்கள் அனைத்தும் ஒரே பார்வையில்.",
  },
  {
    Icon: UsersRound,
    title: "உண்மையான குடும்ப வரன்கள்",
    text: "ஒவ்வொரு வரன் விவரமும் குடும்ப ரீதியாகச் சரிபார்க்கப்பட்ட பின்னரே பதிவிடப்படுகிறது. போலிப் பதிவுகளற்ற தூய சேவை.",
  },
  {
    Icon: Sparkles,
    title: "பாரம்பரிய ஜாதக பொருத்தம்",
    text: "ராசி கட்டம், நவாம்சம், நட்சத்திரம், லக்னம் மற்றும் தோஷ விவரங்களுடன் துல்லியமான ஜாதகப் பதிவுகள்.",
  },
  {
    Icon: ScrollText,
    title: "அனைத்து சமூக வரன்களும்",
    text: "மதம், ஜாதி, சமூகம், மொழி மற்றும் குடும்ப எதிர்பார்ப்புகளின் அடிப்படையில் உகந்த இணையை எளிதில் தேடலாம்.",
  },
  {
    Icon: HeartHandshake,
    title: "தென்னிந்தியப் பண்பாடு & வழிகாட்டுதல்",
    text: "தமிழ், தெலுங்கு, கன்னடம், மலையாளம் ஆகிய பாரம்பரிய முறைகளை மதித்து வேலூர் அலுவலக வழிகாட்டுதலுடன்.",
  },
];

const faqs = [
  {
    q: "வரன் பதிவு செய்வது இலவசமா?",
    a: "ஆம். மணமகன் அல்லது மணமகள் சுயவிவரத்தை இலவசமாகப் பதிவு செய்யலாம். அனைத்து வரன்களின் முழு விவரங்களையும் பார்வையிடவும் குடும்பத்தினரைத் தொடர்பு கொள்ளவும் உறுப்பினர் திட்டம் தேவை.",
  },
  {
    q: "வரன்களின் தொலைபேசி எண்கள் எவ்வாறு பாதுகாக்கப்படுகின்றன?",
    a: "மணமக்கள் மற்றும் குடும்பத்தாரின் தனியுரிமையைக் காக்க, தொலைபேசி எண்கள் பொதுப் பட்டியலில் காட்டப்படுவதில்லை. அலுவலகச் சரிபார்ப்பிற்குப் பிறகு, அனுமதிக்கப்பட்ட வரன்களின் தொடர்பு விவரங்களை உறுப்பினர்கள் பார்வையிடலாம்.",
  },
  {
    q: "உறுப்பினர் அல்லாதவர்கள் தொலைபேசி எண்களைப் பார்க்க முடியுமா?",
    a: "இல்லை. வரன்களின் தொலைபேசி எண்கள் மிகவும் ரகசியமாகப் பாதுகாக்கப்படுகின்றன. உறுப்பினர் சேவை பெற்றவர்கள் மட்டுமே அனுமதிக்கப்பட்ட வரன்களின் தொடர்பு விவரங்களைக் காண இயலும்.",
  },
  {
    q: "உறுப்பினர் திட்ட காலம் முடிந்த பிறகு என்ன நடக்கும்?",
    a: "உங்கள் உறுப்பினர் காலம் முடிந்த பிறகும், தொடர்ந்து 7 நாட்கள் வரன்களின் சுயவிவரங்களைப் பார்வையிடலாம். திட்டத்தைப் புதுப்பித்த பிறகு தொடர்பு விவரங்களைத் தொடர்ந்து காணலாம்.",
  },
];

const steps = [
  {
    n: "01",
    Icon: UserRoundPlus,
    title: "இலவச வரன் பதிவு",
    text: "மணமகன் அல்லது மணமகள் பயோடேட்டா, ஜாதகம் மற்றும் குடும்ப விவரங்களை இலவசமாகப் பதிவு செய்யுங்கள்.",
  },
  {
    n: "02",
    Icon: CalendarClock,
    title: "உறுப்பினர் திட்டத் தேர்வு",
    text: "உங்கள் குடும்பத் தேடலுக்கு ஏற்ற 3 அல்லது 6 மாத உறுப்பினர் சேவையைத் தேர்ந்தெடுக்கவும்.",
  },
  {
    n: "03",
    Icon: Search,
    title: "பொருத்தமான வரன் தேடல்",
    text: "ராசி, நட்சத்திரம், கல்வி, உத்தியோகம் மற்றும் சமூக அடிப்படையில் நம்பகமான வரன்களைப் பார்வையிடுங்கள்.",
  },
  {
    n: "04",
    Icon: PhoneCall,
    title: "குடும்பத்துடன் தொடர்பு",
    text: "பொருத்தமான வரனின் குடும்பத்தினருடன் மரியாதையாகத் தொடர்பு கொண்டு சுப பேச்சுவார்த்தையைத் தொடங்குங்கள்.",
  },
];

const plans = [
  {
    name: "Gold • தங்கம்",
    term: "3 மாதங்கள்",
    termSub: "3 Months",
    blurb: "குறுகிய காலத்தில் விரைவான வரன் தேடலுக்கு.",
    Icon: Gem,
    total: "நேரடி",
    points: [
      "சரிபார்க்கப்பட்ட அனைத்து வரன் விவரங்களும்",
      "தகுதியான வரன்களின் நேரடித் தொடர்பு எண்கள்",
      "ராசி, நட்சத்திரம் & ஜாதகப் பொருத்த விவரங்கள்",
      "காலாவதிக்குப் பின் 7 நாட்கள் பார்வை சலுகை",
    ],
  },
  {
    name: "Platinum • வைரம்",
    term: "6 மாதங்கள்",
    termSub: "6 Months",
    blurb: "அவசரமின்றி நிதானமாக நல்ல வரன் அமைய.",
    Icon: Crown,
    total: "நேரடி",
    featured: true,
    points: [
      "சரிபார்க்கப்பட்ட அனைத்து வரன் விவரங்களும்",
      "தகுதியான வரன்களின் நேரடித் தொடர்பு எண்கள்",
      "ராசி, நட்சத்திரம் & ஜாதகப் பொருத்த விவரங்கள்",
      "காலாவதிக்குப் பின் 7 நாட்கள் பார்வை சலுகை",
      "நீண்ட காலத் தேடலுக்கு மிகச் சிறந்த திட்டம்",
    ],
  },
];

/** Reveals `.reveal` elements as they scroll into view. */
function useReveal(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const els = root.querySelectorAll(".reveal");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add(styles.in));
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add(styles.in);
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ref]);
}

function Heading({ id, kicker, children }) {
  return (
    <header className={`${styles.heading} reveal`}>
      <div className={styles.headingMotif} aria-hidden="true">
        <img
          src="/images/varaghi/motifs/varaghi-bottom-emblem.png"
          alt=""
          className={styles.headingEmblem}
        />
      </div>
      <span className={styles.kicker}>{kicker}</span>
      <h2 id={id}>{children}</h2>
    </header>
  );
}

export default function HomeLandingDesign({
  heroImage = "/images/varaghi/south-indian-wedding-couple.jpg",
}) {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <div className={styles.page} ref={ref}>
      {/* ------------------------------ HERO ------------------------------ */}
      <div className={styles.heroWrap}>
        {/* Decorative Background Assets */}
        <img
          src="/images/varaghi/mandala-watermark.png"
          alt=""
          className={styles.mandalaWatermark}
          aria-hidden="true"
        />
        <img
          src="/images/varaghi/gold-corner.png"
          alt=""
          className={styles.goldCornerTopRight}
          aria-hidden="true"
        />
        <img
          src="/images/varaghi/gold-corner.png"
          alt=""
          className={styles.goldCornerTopLeft}
          aria-hidden="true"
        />

        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroText}>
            <span className={styles.heroTrustBadge}>
              <ShieldCheck size={14} aria-hidden="true" />
              ஸ்ரீ வாராஹி திருமண தகவல் மையம் &bull; {SITE_CONTACT.officeCityTamil}
            </span>
            <h1 id="home-title">
              தமிழர்களின் நீண்ட நாள் தேடலுக்கு <em>ஓர் நிரந்தர தீர்வு</em>
            </h1>
            <p>
              மதம், ஜாதி, எல்லை — எதையும் கடந்து இணைக்கும் உண்மையான உறவுகள். பாரம்பரிய ஜாதக பொருத்தம்,
              முழுமையான குடும்பப் பின்னணி மற்றும் நம்பகமான தனியுரிமையுடன் உங்கள் இல்லத்திற்கு ஏற்ற
              மங்கல வரனைத் தேர்ந்தெடுங்கள்.
            </p>
            <div className={styles.actions}>
              <Link href="/register" className={styles.btnPrimary}>
                இலவச வரன் பதிவு <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/members" className={styles.btnOutline}>
                வரன்களைப் பார்க்க
              </Link>
            </div>
            <div className={styles.served}>
              <span>சேவை வழங்கும் மொழிகள் &bull; Languages</span>
              <ul className={styles.langs} aria-label="Languages served">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.heroArt}>
            <div className={styles.arch}>
              <Image
                src={heroImage}
                alt="Traditional South Indian wedding bride and groom"
                fill
                priority
                sizes="(max-width: 900px) 80vw, 420px"
                className={styles.archImg}
              />
            </div>
            <svg className={styles.ring} viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ringPath" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#ringPath" textLength="480" lengthAdjust="spacing">VARAGHI MATRIMONY • TRUST • TRADITION • FAMILY •</textPath>
              </text>
              <circle cx="100" cy="100" r="4" />
            </svg>
          </div>
        </section>
      </div>

      {/* ----------------------- BOTTOM FEATURE STRIP ----------------------- */}
      <section className={styles.featureStrip} aria-label="Key Platform Guarantees">
        <div className={styles.featureStripEmblem} aria-hidden="true">
          <img
            src="/images/varaghi/motifs/varaghi-bottom-emblem.png"
            alt=""
            className={styles.featureEmblemImg}
          />
        </div>
        <div className={styles.featureGrid}>
          {bottomFeatures.map(({ Icon, title, tamilTitle, text }) => (
            <div key={title} className={styles.featureItem}>
              <div className={styles.featureIconWrap}>
                <Icon size={24} aria-hidden="true" />
              </div>
              <div className={styles.featureText}>
                <h3>{title}</h3>
                {tamilTitle && <span className={styles.featureTamilSub}>{tamilTitle}</span>}
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------- COMMUNITY RIBBON ----------------------- */}
      <div className={styles.communityRibbon} aria-label="Communities Served">
        <div className="container">
          <p className={styles.communityRibbonText}>
            <strong>அனைத்து சமூக வரன்களும் ஒரே தளத்தில்:</strong> வன்னியர் &bull; முதலியார் &bull; நாடார் &bull; நாயுடு &bull; பிள்ளை &bull; பிராமணர் &bull; யாதவர் &bull; செட்டியார் &bull; விஸ்வகர்மா &bull; மற்றும் அனைத்து தென்னிந்திய சமூகங்களும்
          </p>
        </div>
      </div>

      {/* ------------------------------ FACTS ------------------------------ */}
      <section className={styles.facts} aria-label="At a glance">
        <div className={styles.factsInner}>
          {facts.map((f) => (
            <div key={f.label} className="reveal">
              <span className={styles.factIcon}><f.Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span>
              <p>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------------------- FEATURES ----------------------------- */}
      <section className={styles.section} aria-labelledby="why-title">
        <div className={styles.why}>
          <aside className={`${styles.whyIntro} reveal`}>
            <span className={styles.whyKicker}>எங்கள் தனிச்சிறப்புகள்</span>
            <h2 id="why-title">குடும்பங்களின் நம்பிக்கையுடன் இணையும் புனித உறவுகள்</h2>
            <p>
              விளம்பரங்களுக்கான மேலோட்டமான தளமாக அல்லாமல், தமிழர்களின் பாரம்பரியக் கலாச்சாரம்,
              ஜாதக நம்பிக்கை மற்றும் குடும்ப கௌரவத்தை மதித்து செயல்படும் உண்மையான திருமண சேவை.
            </p>
            <Link href="/register" className={styles.btnGold}>
              இலவசப் பதிவு செய்க <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </aside>

          <div className={styles.whyGrid}>
            {features.map(({ Icon, title, text }, i) => (
              <article key={title} className="reveal" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className={styles.whyTop}>
                  <span className={styles.featIcon}><Icon size={22} strokeWidth={1.7} aria-hidden="true" /></span>
                  <span className={styles.whyNum}>0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------- HOW IT WORKS --------------------------- */}
      <section id="how-it-works" className={`${styles.section} ${styles.lotusDecoWrap}`} aria-labelledby="how-title">
        <img
          src="/images/varaghi/motifs/lotus-ornament.svg"
          alt=""
          className={styles.lotusDecoLeft}
          aria-hidden="true"
        />
        <img
          src="/images/varaghi/motifs/lotus-ornament.svg"
          alt=""
          className={styles.lotusDecoRight}
          aria-hidden="true"
        />
        <Heading id="how-title" kicker="எளிய வழிமுறை &bull; சுப ஆரம்பம்">
          நான்கு எளிய படிகளில் மங்கல வரன்
        </Heading>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li
              key={s.n}
              className="reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <span className={styles.stepIcon}>
                <s.Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                <b>{s.n}</b>
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ----------------------------- PRIVACY ----------------------------- */}
      <section id="privacy" className={styles.privacy} aria-labelledby="privacy-title">
        <div className={styles.privacyInner}>
          <div className="reveal">
            <span className={styles.kicker}>குடும்பத் தனியுரிமை &amp; பாதுகாப்பு</span>
            <h2 id="privacy-title">
              மணமக்களின் தகவலும் பாதுகாப்பும் எங்கள் முதல் கடமை
            </h2>
            <p>
              மணமகள் மற்றும் மணமகன் குடும்பத்தாரின் தொலைபேசி எண்கள் எந்தவொரு பொதுப் பட்டியலிலும்
              வெளியிடப்படாது. குடும்ப கௌரவத்தைப் பேணும் வகையில் பாதுகாப்பான முறையிலேயே தொடர்பு
              விவரங்கள் பகிரப்படுகின்றன.
            </p>
            <ul className={styles.points}>
              <li><span><ShieldCheck size={16} aria-hidden="true" /></span> பொதுப் பார்வையில் தொலைபேசி எண்கள் மறைக்கப்படும்</li>
              <li><span><Lock size={16} aria-hidden="true" /></span> அலுவலகச் சரிபார்ப்பிற்குப் பிறகே தொடர்பு அனுமதி</li>
              <li><span><Check size={16} aria-hidden="true" /></span> பெண் வரன்கள் மற்றும் குடும்பத்தினருக்கு 100% பாதுகாப்பு</li>
            </ul>
          </div>

          <div className={`${styles.lockCard} reveal`} aria-hidden="true">
            <span className={styles.lockLabel}>தொடர்பு எண் பாதுகாப்பு</span>
            <div className={styles.lockNumber}>
              <Phone size={18} />
              <span>+91 98••• ••210</span>
              <Lock size={16} />
            </div>
            <div className={styles.lockBtn}>
              <ShieldCheck size={16} /> 100% குடும்பப் பாதுகாப்பு உறுதி
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- MEMBERSHIP ----------------------------- */}
      <section id="membership" className={styles.section} aria-labelledby="plans-title">
        <Heading id="plans-title" kicker="உறுப்பினர் சேவை">
          உங்கள் தேடலுக்கு ஏற்ற உறுப்பினர் திட்டம்
        </Heading>
        <div className={styles.plans}>
          {plans.map((p, i) => (
            <article
              key={p.name}
              className={`${styles.plan} ${p.featured ? styles.planFeatured : ""} reveal`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              {p.featured && <span className={styles.tag}>அதிகம் விரும்பப்படும் திட்டம்</span>}
              <header className={styles.planHead}>
                <span className={styles.planIcon}><p.Icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
                <div>
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                </div>
              </header>

              <div className={styles.planBody}>
                <div className={styles.planTerm}>
                  <strong>{p.term}</strong>
                  <span>உறுப்பினர் சேவை<br />({p.termSub})</span>
                </div>
                <div className={styles.planCredits}>
                  <strong>{p.total}</strong>
                  <span>குடும்பத் தொடர்பு<br />வசதி</span>
                </div>
              </div>

              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>
                    <span><Check size={13} strokeWidth={3} aria-hidden="true" /></span> {pt}
                  </li>
                ))}
              </ul>

              <div className={styles.planFoot}>
                <p className={styles.price}>கட்டண விவரம் விரைவில் அறிவிக்கப்படும்</p>
                <Link href="/register" className={p.featured ? styles.btnGold : styles.btnPrimary}>
                  இன்றே தொடங்குங்கள் <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        <p className={styles.note}>பதிவு முற்றிலும் இலவசம். ஆன்லைன் கட்டண வசதி விரைவில் பயன்பாட்டிற்கு வரும்.</p>
      </section>

      {/* ------------------------------- FAQ ------------------------------- */}
      <section className={styles.faqSectionWrap} aria-labelledby="faq-title">
        <img
          src="/images/varaghi/motifs/lotus-ornament.svg"
          alt=""
          className={styles.faqLotusLeft}
          aria-hidden="true"
        />
        <img
          src="/images/varaghi/motifs/lotus-ornament.svg"
          alt=""
          className={styles.faqLotusRight}
          aria-hidden="true"
        />
        <div className={`${styles.section} ${styles.faqSection}`}>
          <div className={styles.faqWrap}>
            <aside className={`${styles.faqIntro} reveal`}>
              <span className={styles.kicker}>அடிக்கடி கேட்கப்படும் கேள்விகள்</span>
              <h2 id="faq-title">குடும்பங்களின் பொதுவான சந்தேகங்கள்</h2>
              <p>வரன் பதிவு, ஜாதக விவரம், பாதுகாப்பு மற்றும் உறுப்பினர் சேவை குறித்த முக்கியத் தகவல்கள்.</p>
              <div className={styles.faqHelp}>
                <Mail size={18} aria-hidden="true" />
                <span>
                  பதிவு செய்வது முற்றிலும் இலவசம். முதலில் வரன்களைப் பார்வையிட்டு, உங்கள் குடும்பத்திற்கு
                  மனநிறைவு ஏற்பட்ட பின் உறுப்பினர் திட்டத்தைத் தேர்வு செய்யலாம்.
                </span>
              </div>
            </aside>
            <div className={styles.faq}>
              {faqs.map(({ q, a }, i) => (
                <details key={q} className="reveal" open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------- CTA ------------------------------- */}
      <section className={styles.ctaWrap} aria-labelledby="cta-title">
        <div className={`${styles.cta} reveal`}>
          <div className={styles.ctaText}>
            <div className={styles.ctaEmblemWrap} aria-hidden="true">
              <img
                src="/images/varaghi/motifs/varaghi-bottom-emblem.png"
                alt=""
                className={styles.ctaEmblem}
              />
            </div>
            <span className={styles.whyKicker}>மங்கல வாழ்க்கை மலர</span>
            <h2 id="cta-title">உங்கள் குடும்பத்திற்கான மங்கல வரனை இன்றே தேடுங்கள்</h2>
            <p>
              சில நிமிடங்களில் இலவசமாகப் பதிவு செய்யுங்கள். பாரம்பரிய ஜாதகம், குடும்பப் பின்னணி மற்றும்
              முழுப் பாதுகாப்புடன் உங்கள் இல்லத்திற்கு ஏற்ற வாழ்க்கைத் துணையை அமைத்திடுங்கள்.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/register" className={styles.btnGold}>
                இலவசப் பதிவு செய்க <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/login" className={styles.btnGhost}>
                உறுப்பினர் நுழைவு (Sign In)
              </Link>
            </div>
            <ul className={styles.ctaPoints}>
              <li><Check size={15} aria-hidden="true" /> இலவசப் பதிவு</li>
              <li><Check size={15} aria-hidden="true" /> பாதுகாப்பான தொலைபேசி எண்கள்</li>
              <li><Check size={15} aria-hidden="true" /> அலுவலக நேரடி வழிகாட்டுதல்</li>
            </ul>
          </div>
          <div className={styles.ctaPhoto} aria-hidden="true">
            <Image src={heroImage} alt="Auspicious South Indian wedding couple" fill sizes="(max-width: 900px) 100vw, 480px" className={styles.ctaImg} />
          </div>
        </div>
      </section>

      {/* --------------------------- OFFICE CONTACT --------------------------- */}
      <section id="contact" className={styles.officeStripWrap} aria-labelledby="home-office-title">
        <div className={`${styles.officeStripCard} reveal`}>
          <div className={styles.officeStripInfo}>
            <span className={styles.kicker}>நேரடி அலுவலகத் தொடர்பு &bull; {SITE_CONTACT.officeCityTamil}</span>
            <h2 id="home-office-title">வேலூர் தலைமை அலுவலகம்</h2>
            <p className={styles.officeStripSub}>
              எங்கள் அலுவலகத்திற்கு நேரடியாக வருகை தந்து அல்லது தொலைபேசி வாயிலாகத் தொடர்பு கொண்டு வரன் பதிவு &amp; வழிகாட்டுதல் பெறலாம்.
            </p>
            <div className={styles.officeStripList}>
              <div className={styles.officeStripItem}>
                <MapPin size={17} aria-hidden="true" />
                <span>{SITE_CONTACT.officeAddress}</span>
              </div>
              <div className={styles.officeStripItem}>
                <PhoneCall size={17} aria-hidden="true" />
                <a href={SITE_CONTACT.phoneHref}>{SITE_CONTACT.phoneDisplay}</a>
              </div>
              <div className={styles.officeStripItem}>
                <Mail size={17} aria-hidden="true" />
                <a href={SITE_CONTACT.emailHref}>{SITE_CONTACT.email}</a>
              </div>
              <div className={styles.officeStripItem}>
                <Clock size={17} aria-hidden="true" />
                <span>{SITE_CONTACT.officeHoursTa}</span>
              </div>
            </div>
          </div>

          <div className={styles.officeStripActions}>
            <a href={SITE_CONTACT.phoneHref} className={styles.btnPrimary}>
              <PhoneCall size={16} aria-hidden="true" /> Call {SITE_CONTACT.phoneDisplay}
            </a>
            <a
              href={SITE_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.btnWhatsapp}
            >
              <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
            </a>
            <Link href="/contact" className={styles.btnOutline}>
              Contact &amp; Office Details <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
