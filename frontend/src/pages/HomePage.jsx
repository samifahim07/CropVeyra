import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe2,
  Leaf,
  Sprout,
  ScanLine,
  MessageCircle,
  BarChart3,
  BookOpen,
  UploadCloud,
  BrainCircuit,
  ClipboardCheck,
  ShieldCheck,
  Zap,
  Languages,
  Menu,
  X,
  UserRound,
  CheckCircle2,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

// Keep these two files inside: frontend/src/assets/
// Both images should have NO baked-in text. The website adds translated text itself.

import farmerHeroBn from "../assets/cropveyra-farmer-clean.png";
import farmerHeroEn from "../assets/cropveyra-farmer-clean.png";
import diseaseLeaf from "../assets/disease-leaf.png";


import "./HomePage.css";

/* =====================================================
   1. HERO SLIDES
   The farmer slide uses a language-specific image.
   The remaining agricultural backgrounds stay unchanged.
===================================================== */

const slides = [
  {
    id: "farmer",
    farmer: true,
    altEn: "Bangladeshi farmer checking a crop in a rice field",
    altBn: "ধানক্ষেতে ফসল পরীক্ষা করছেন একজন বাংলাদেশি কৃষক",
  },
  {
    id: "aerial-fields",
    image:
      "https://images.unsplash.com/photo-1701473738389-38682ebf39c6?auto=format&fit=crop&w=2000&q=85",
    altEn: "Aerial view of agricultural farmland",
    altBn: "উপর থেকে দেখা বিস্তৃত কৃষিজমি",
  },
  {
    id: "green-fields",
    image:
      "https://images.unsplash.com/photo-1622760219088-90c1576336a1?auto=format&fit=crop&w=2000&q=85",
    altEn: "Green agricultural fields",
    altBn: "সবুজ কৃষিজমি",
  },
  {
    id: "paddy-fields",
    image:
      "https://images.unsplash.com/photo-1753149816489-00abe831bcde?auto=format&fit=crop&w=2000&q=85",
    altEn: "Aerial view of paddy fields",
    altBn: "উপর থেকে দেখা ধানক্ষেত",
  },
  {
    id: "agricultural-landscape",
    image:
      "https://images.pexels.com/photos/28319622/pexels-photo-28319622.jpeg?cs=srgb&dl=pexels-mahatphoto-28319622.jpg&fm=jpg",
    altEn: "Rural agricultural landscape",
    altBn: "গ্রামীণ কৃষি প্রাকৃতিক দৃশ্য",
  },
  {
    id: "drone-video",
    image:
      "https://images.pexels.com/photos/36500842/pexels-photo-36500842.jpeg?cs=srgb&dl=pexels-sagor-mondol-2158436561-36500842.jpg&fm=jpg",
    video: "/videos/cropveyra-drone-4k.mp4",
    altEn: "4K drone footage of agricultural fields",
    altBn: "কৃষিজমির 4K ড্রোন দৃশ্য",
  },
  {
    id: "golden-paddy",
    image:
      "https://images.unsplash.com/photo-1714830561799-8bb45bf4beb1?auto=format&fit=crop&w=2000&q=85",
    altEn: "Golden paddy field at sunset",
    altBn: "সূর্যাস্তের আলোয় সোনালি ধানক্ষেত",
  },
  {
    id: "fresh-crops",
    image:
      "https://images.unsplash.com/photo-1789113365434-97c7d809f7af?auto=format&fit=crop&w=2000&q=85",
    altEn: "Fresh green crops",
    altBn: "সতেজ সবুজ ফসল",
  },
];

/* =====================================================
   2. ENGLISH AND BANGLA CONTENT
===================================================== */

const translations = {
  en: {
    nav: ["Home", "Disease Detection", "AI Assistant", "History", "About"],
    tagline: "Smart Plant Health Platform",
    badge: "AI-Powered Crop Health Assistant",
    title: "Keep Your Crops",
    title2: "Healthy with",
    highlight: "CropVeyra AI",
    description:
      "Detect plant diseases, get accurate results, and receive practical farming guidance — all in one smart platform for Bangladesh's farmers.",
    detect: "Detect Disease Now",
    assistant: "Ask AI Assistant",
    features: [
      "Fast & Accurate Detection",
      "Top-3 Predictions",
      "Farming Guidance",
      "Bangla & English Support",
    ],
    quick: [
      ["Disease Detection", "Upload a plant image and identify the disease"],
      ["AI Assistant", "Get instant farming advice in your language"],
      ["My History", "View your previous detections and results"],
      ["Crop Knowledge", "Learn about diseases, prevention and care"],
    ],
    how: "HOW IT WORKS",
    howTitle: "Detect Plant Disease",
    howHighlight: "in 3 Simple Steps",
    howDescription:
      "A fast, easy, and reliable way to keep your crops healthy.",
    imageLabel: "Crop Health Analysis",
    steps: [
      ["Upload Image", "Choose a clear photo of the affected plant."],
      ["AI Analysis", "Our model analyzes and predicts the disease."],
      ["Get Results", "View top-3 predictions, confidence & care tips."],
    ],
    stats: [
      ["96.8%", "Detection Accuracy"],
      ["38+", "Plant Diseases"],
      ["Bangla + English", "Bilingual Support"],
      ["Farmer Trusted", "Simple & Reliable"],
    ],
    scan: [
      "Plant Health Scan",
      "Analyzing...",
      "Detecting disease...",
      "Generating advice...",
    ],
    previous: "Previous slide",
    next: "Next slide",
    profile: "Profile",
    changeLanguage: "Change language",
    showSlide: "Show slide",
    toggleMenu: "Toggle navigation menu",
  },
  bn: {
    nav: ["হোম", "রোগ শনাক্তকরণ", "এআই সহকারী", "ইতিহাস", "আমাদের সম্পর্কে"],
    tagline: "স্মার্ট উদ্ভিদ স্বাস্থ্য প্ল্যাটফর্ম",
    badge: "এআই চালিত ফসল স্বাস্থ্য সহকারী",
    title: "আপনার ফসল রাখুন",
    title2: "সুস্থ ও নিরাপদ",
    highlight: "CropVeyra AI",
    description:
      "গাছের রোগ শনাক্ত করুন, সঠিক ফলাফল জানুন এবং বাংলাদেশের কৃষকদের জন্য প্রয়োজনীয় কৃষি পরামর্শ পান।",
    detect: "এখনই রোগ শনাক্ত করুন",
    assistant: "এআই সহকারীকে জিজ্ঞাসা করুন",
    features: [
      "দ্রুত ও নির্ভুল শনাক্তকরণ",
      "সেরা ৩টি পূর্বাভাস",
      "কৃষি পরামর্শ",
      "বাংলা ও ইংরেজি",
    ],
    quick: [
      ["রোগ শনাক্তকরণ", "গাছের ছবি দিয়ে সম্ভাব্য রোগ শনাক্ত করুন"],
      ["এআই সহকারী", "নিজের ভাষায় কৃষি পরামর্শ পান"],
      ["আমার ইতিহাস", "আগের শনাক্তকরণ ও ফলাফল দেখুন"],
      ["কৃষি জ্ঞান", "রোগ, প্রতিরোধ ও পরিচর্যা সম্পর্কে জানুন"],
    ],
    how: "যেভাবে কাজ করে",
    howTitle: "গাছের রোগ শনাক্ত করুন",
    howHighlight: "মাত্র ৩টি সহজ ধাপে",
    howDescription:
      "আপনার ফসলের স্বাস্থ্য বুঝতে সহজ ও নির্ভরযোগ্য পদ্ধতি।",
    imageLabel: "ফসলের স্বাস্থ্য বিশ্লেষণ",
    steps: [
      ["ছবি আপলোড", "আক্রান্ত গাছের পাতার পরিষ্কার ছবি দিন।"],
      ["এআই বিশ্লেষণ", "আমাদের মডেল ছবি বিশ্লেষণ করে রোগের পূর্বাভাস দেবে।"],
      ["ফলাফল দেখুন", "সেরা ৩টি পূর্বাভাস ও পরিচর্যার পরামর্শ দেখুন।"],
    ],
    stats: [
      ["96.8%", "শনাক্তকরণের নির্ভুলতা"],
      ["38+", "উদ্ভিদের রোগ"],
      ["বাংলা + ইংরেজি", "দ্বিভাষিক সহায়তা"],
      ["কৃষকবান্ধব", "সহজ ও নির্ভরযোগ্য"],
    ],
    scan: [
      "ফসল স্বাস্থ্য পরীক্ষা",
      "বিশ্লেষণ চলছে...",
      "রোগ শনাক্ত হচ্ছে...",
      "পরামর্শ তৈরি হচ্ছে...",
    ],
    previous: "আগের স্লাইড",
    next: "পরের স্লাইড",
    profile: "প্রোফাইল",
    changeLanguage: "ভাষা পরিবর্তন করুন",
    showSlide: "স্লাইড দেখুন",
    toggleMenu: "নেভিগেশন মেনু খুলুন",
  },
};

/* =====================================================
   3. ICONS AND ROUTES
===================================================== */

const quickIcons = [ScanLine, MessageCircle, BarChart3, BookOpen];
const stepIcons = [UploadCloud, BrainCircuit, ClipboardCheck];
const statIcons = [Leaf, BarChart3, Languages, ShieldCheck];
const featureIcons = [Zap, BarChart3, Leaf, Languages];

const navLinks = ["/", "/detect", "/assistant", "/history", "#about"];
const quickLinks = ["/detect", "/assistant", "/history", "#about"];

/* =====================================================
   4. HOMEPAGE COMPONENT
===================================================== */

export default function HomePage() {
  const { language, toggleLanguage } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const droneVideoRef = useRef(null);

  const isBangla = language === "bn";
  const t = translations[isBangla ? "bn" : "en"];
  const currentSlide = slides[activeSlide] || slides[0];
  const farmerHero = isBangla ? farmerHeroBn : farmerHeroEn;

  /* Automatically move to the next slide. */
  useEffect(() => {
    const delay = currentSlide.video ? 9000 : 6000;
    const timer = window.setTimeout(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeSlide, currentSlide.video]);

  /* Play the drone video only while its slide is active. */
  useEffect(() => {
    const video = droneVideoRef.current;
    if (!video) return undefined;

    if (!currentSlide.video) {
      video.pause();
      return undefined;
    }

    const playVideo = async () => {
      try {
        video.currentTime = 0;
        await video.play();
      } catch {
        // The poster image remains visible if autoplay is blocked.
      }
    };

    if (video.readyState >= 2) {
      playVideo();
    } else {
      const handleCanPlay = () => playVideo();
      video.addEventListener("canplay", handleCanPlay, { once: true });

      return () => {
        video.removeEventListener("canplay", handleCanPlay);
        video.pause();
      };
    }

    return () => video.pause();
  }, [activeSlide, currentSlide.video]);

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const previousSlide = () => {
    setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setActiveSlide(index);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="cv-home">
      {/* NAVBAR */}
      <header className="cv-header">
        <div className="cv-nav-container">
          <Link to="/" className="cv-brand" onClick={closeMenu}>
            <span className="cv-brand-icon">
              <Leaf size={31} fill="currentColor" />
            </span>
            <span className="cv-brand-name">
              CropVeyra <b>AI</b>
            </span>
            <span className="cv-brand-tagline">{t.tagline}</span>
          </Link>

          <nav className={`cv-nav-links ${menuOpen ? "open" : ""}`}>
            {t.nav.map((item, index) => {
              const path = navLinks[index];
              const commonProps = {
                key: item,
                className: index === 0 ? "active" : "",
                onClick: closeMenu,
              };

              return path.startsWith("#") ? (
                <a href={path} {...commonProps}>
                  {item}
                </a>
              ) : (
                <Link to={path} {...commonProps}>
                  {item}
                </Link>
              );
            })}
          </nav>

          <div className="cv-nav-actions">
            <button
              type="button"
              className="cv-language"
              onClick={toggleLanguage}
              aria-label={t.changeLanguage}
              title={t.changeLanguage}
            >
              <Globe2 size={19} />
              {isBangla ? "বাংলা" : "EN"}
              <span>⌄</span>
            </button>

            <button
              type="button"
              className="cv-language cv-bangla"
              onClick={toggleLanguage}
              aria-label={isBangla ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
            >
              {isBangla ? "English" : "বাংলা"}
            </button>

            <Link to="/profile" className="cv-profile" aria-label={t.profile}>
              <UserRound size={23} />
            </Link>

            <button
              type="button"
              className="cv-menu-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={t.toggleMenu}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          className={`cv-hero ${currentSlide.farmer ? "cv-hero-farmer" : ""}`}
          id="home"
        >
          {/* BACKGROUND SLIDES */}
          <div className="cv-hero-images">
            {slides.map((slide, index) => {
              const visible = activeSlide === index;
              const slideAlt = isBangla ? slide.altBn : slide.altEn;

              if (slide.video) {
                return (
                  <video
                    key={slide.id}
                    ref={droneVideoRef}
                    className={`cv-hero-video ${visible ? "visible" : ""}`}
                    src={slide.video}
                    poster={slide.image}
                    muted
                    playsInline
                    loop
                    preload="metadata"
                    aria-label={slideAlt}
                  />
                );
              }

              return (
                <img
                  key={slide.id}
                  src={slide.farmer ? farmerHero : slide.image}
                  alt={slideAlt}
                  className={`cv-hero-image ${visible ? "visible" : ""} ${
                    slide.farmer ? "farmer-slide" : ""
                  }`}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                />
              );
            })}
          </div>

          <div className="cv-hero-overlay" />

          {/* HERO TEXT */}
          <div className="cv-hero-container">
            <div className="cv-hero-copy">
              <div className="cv-hero-badge">
                <Sprout size={18} />
                {t.badge}
              </div>

              <h1>
                {t.title}
                <br />
                {t.title2}
                <br />
                <span>{t.highlight}</span>
              </h1>

              <p className="cv-hero-description">{t.description}</p>

              <div className="cv-hero-buttons">
                <Link to="/detect" className="cv-primary-button">
                  <ScanLine size={21} />
                  {t.detect}
                  <ArrowRight size={19} />
                </Link>

                <Link to="/assistant" className="cv-secondary-button">
                  <MessageCircle size={21} />
                  {t.assistant}
                </Link>
              </div>

              <div className="cv-hero-features">
                {t.features.map((feature, index) => {
                  const Icon = featureIcons[index];
                  return (
                    <div className="cv-hero-feature" key={feature}>
                      <Icon size={25} />
                      <span>{feature}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* TRANSLATED AI SCAN PANEL — WEBSITE TEXT, NOT IMAGE TEXT */}
          <div className="cv-scan-ui">
            <div className="cv-scan-frame">
              <span className="corner top-left" />
              <span className="corner top-right" />
              <span className="corner bottom-left" />
              <span className="corner bottom-right" />
              <div className="cv-scan-line" />
              <div className="cv-scan-target">
                <Leaf size={34} />
              </div>
            </div>

            <div className="cv-scan-panel">
              <h3>
                <Leaf size={19} />
                {t.scan[0]}
              </h3>
              {t.scan.slice(1).map((item) => (
                <p key={item}>
                  <CheckCircle2 size={17} />
                  {item}
                </p>
              ))}
            </div>
          </div>

          {/* SLIDER ARROWS */}
          <button
            type="button"
            className="cv-slider-arrow prev"
            onClick={previousSlide}
            aria-label={t.previous}
          >
            <ChevronLeft size={28} />
          </button>

          <button
            type="button"
            className="cv-slider-arrow next"
            onClick={nextSlide}
            aria-label={t.next}
          >
            <ChevronRight size={28} />
          </button>

          {/* SLIDER INDICATORS */}
          <div className="cv-slider-dots">
            {slides.map((slide, index) => (
              <button
                type="button"
                key={slide.id}
                className={activeSlide === index ? "selected" : ""}
                onClick={() => goToSlide(index)}
                aria-label={`${t.showSlide} ${index + 1}`}
                aria-current={activeSlide === index ? "true" : undefined}
              />
            ))}
          </div>
        </section>

        {/* QUICK ACCESS MODULES */}
        <section className="cv-quick-section">
          <div className="cv-quickbar">
            {t.quick.map((item, index) => {
              const Icon = quickIcons[index];
              const path = quickLinks[index];
              const cardClass = `cv-quick-card ${index === 0 ? "featured" : ""}`;
              const content = (
                <>
                  <div className="cv-quick-icon">
                    <Icon size={37} strokeWidth={2} />
                  </div>
                  <div>
                    <h3>{item[0]}</h3>
                    <p>{item[1]}</p>
                  </div>
                </>
              );

              return path.startsWith("#") ? (
                <a href={path} className={cardClass} key={item[0]}>
                  {content}
                </a>
              ) : (
                <Link to={path} className={cardClass} key={item[0]}>
                  {content}
                </Link>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="cv-how-section" id="about">
          <div className="cv-how-image">
            <img src={diseaseLeaf} alt={isBangla ? "রোগাক্রান্ত গাছের পাতা" : "Plant leaf showing disease symptoms"} />
            <div className="cv-image-scan-frame" />
            <div className="cv-image-label">
              <Leaf size={20} />
              {t.imageLabel}
            </div>
          </div>

          <div className="cv-how-intro">
            <span className="cv-section-label">
              <Leaf size={17} />
              {t.how}
            </span>
            <h2>
              {t.howTitle}
              <br />
              <span>{t.howHighlight}</span>
            </h2>
            <p>{t.howDescription}</p>
          </div>

          <div className="cv-step-list">
            {t.steps.map((step, index) => {
              const Icon = stepIcons[index];
              return (
                <article className="cv-step-card" key={step[0]}>
                  <span className="cv-step-number">{index + 1}</span>
                  <div className="cv-step-icon">
                    <Icon size={40} strokeWidth={1.7} />
                  </div>
                  <h3>{step[0]}</h3>
                  <p>{step[1]}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* STATISTICS */}
        <section className="cv-stats-section">
          <div className="cv-stats-bar">
            {t.stats.map((stat, index) => {
              const Icon = statIcons[index];
              return (
                <div className="cv-stat" key={stat[0]}>
                  <Icon size={33} strokeWidth={1.8} />
                  <div>
                    <strong>{stat[0]}</strong>
                    <span>{stat[1]}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
