
import { useState } from 'react'
import {
  ArrowRight,
  CheckCircle2,
  Globe2,
  Leaf,
  Menu,
  MessageCircle,
  ScanLine,
  ShieldCheck,
  Sprout,
  X,
  Sparkles,
  UploadCloud,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import './App.css'

const translations = {
  en: {
    nav: {
      home: 'Home',
      how: 'How it works',
      features: 'Features',
      about: 'About',
      cta: 'Get Started',
    },
    hero: {
      tag: 'SMART AGRICULTURE, SIMPLIFIED',
      title: 'Healthy Plants.',
      highlight: 'Smarter Farming.',
      description:
        'Discover plant diseases, understand your crops, and get helpful agricultural guidance with AI-powered technology.',
      primary: 'Explore CropVeyra',
      secondary: 'How it works',
      trust: 'Designed to make plant care easier for everyone.',
    },
    visual: {
      label: 'AI-powered platform',
      title: 'Your crops deserve better care.',
      subtitle: 'Knowledge for healthier plants',
      tag: 'Smart plant health',
    },
    features: {
      tag: 'WHAT WE OFFER',
      title: 'Everything you need to',
      highlight: 'care for your crops.',
      description:
        'Simple tools and intelligent assistance to help you understand plant health and make informed decisions.',
      items: [
        {
          title: 'Plant Disease Detection',
          description:
            'Upload a plant image and let our AI model identify possible diseases.',
        },
        {
          title: 'Intelligent Insights',
          description:
            'Explore the top predicted conditions and understand the model results.',
        },
        {
          title: 'AI Agricultural Assistant',
          description:
            'Ask questions and receive practical agricultural guidance in your language.',
        },
      ],
    },
    how: {
      tag: 'SIMPLE PROCESS',
      title: 'How CropVeyra works',
      description:
        'Getting started is simple. Three easy steps help you understand your plant health.',
      steps: [
        {
          title: 'Upload an image',
          description:
            'Choose a clear photo of the affected plant leaf.',
        },
        {
          title: 'Get AI insights',
          description:
            'Our trained model analyzes the image and provides possible predictions.',
        },
        {
          title: 'Learn what to do',
          description:
            'Explore the results and ask our AI assistant for further guidance.',
        },
      ],
    },
    cta: {
      tag: 'GROW WITH CONFIDENCE',
      title: 'Better plant care starts with better understanding.',
      description:
        'Explore CropVeyra and discover a smarter way to understand plant health.',
      button: 'Discover CropVeyra',
    },
    footer: {
      description:
        'An AI-powered platform designed to make agricultural knowledge more accessible.',
      rights: 'All rights reserved.',
    },
  },

  bn: {
    nav: {
      home: 'হোম',
      how: 'যেভাবে কাজ করে',
      features: 'ফিচারসমূহ',
      about: 'আমাদের সম্পর্কে',
      cta: 'শুরু করুন',
    },
    hero: {
      tag: 'স্মার্ট কৃষি, সহজ সমাধান',
      title: 'সুস্থ গাছ।',
      highlight: 'উন্নত কৃষি।',
      description:
        'এআই প্রযুক্তির সাহায্যে গাছের রোগ সম্পর্কে জানুন, ফসলের অবস্থা বুঝুন এবং প্রয়োজনীয় কৃষি পরামর্শ পান।',
      primary: 'ক্রপভেইরা সম্পর্কে জানুন',
      secondary: 'যেভাবে কাজ করে',
      trust: 'সবার জন্য সহজ ও কার্যকর উদ্ভিদ পরিচর্যা।',
    },
    visual: {
      label: 'এআই প্রযুক্তিনির্ভর প্ল্যাটফর্ম',
      title: 'আপনার ফসলের যত্ন হোক আরও উন্নত।',
      subtitle: 'সুস্থ গাছের জন্য প্রয়োজনীয় তথ্য',
      tag: 'স্মার্ট উদ্ভিদ পরিচর্যা',
    },
    features: {
      tag: 'আমাদের সেবাসমূহ',
      title: 'ফসলের যত্নে প্রয়োজনীয়',
      highlight: 'স্মার্ট সমাধান।',
      description:
        'গাছের স্বাস্থ্য বুঝতে এবং সঠিক সিদ্ধান্ত নিতে সহজ ও বুদ্ধিমান প্রযুক্তির সহায়তা নিন।',
      items: [
        {
          title: 'গাছের রোগ শনাক্তকরণ',
          description:
            'গাছের ছবি আপলোড করুন এবং এআই মডেলের মাধ্যমে সম্ভাব্য রোগ সম্পর্কে জানুন।',
        },
        {
          title: 'বুদ্ধিমান বিশ্লেষণ',
          description:
            'সম্ভাব্য তিনটি রোগের পূর্বাভাস এবং মডেলের ফলাফল সম্পর্কে জানুন।',
        },
        {
          title: 'এআই কৃষি সহকারী',
          description:
            'নিজের ভাষায় প্রশ্ন করুন এবং ব্যবহারিক কৃষি পরামর্শ পান।',
        },
      ],
    },
    how: {
      tag: 'সহজ তিনটি ধাপ',
      title: 'যেভাবে কাজ করে ক্রপভেইরা',
      description:
        'মাত্র তিনটি সহজ ধাপে আপনার গাছের স্বাস্থ্য সম্পর্কে ধারণা পান।',
      steps: [
        {
          title: 'ছবি আপলোড করুন',
          description:
            'আক্রান্ত গাছের পাতার একটি পরিষ্কার ছবি নির্বাচন করুন।',
        },
        {
          title: 'এআই বিশ্লেষণ পান',
          description:
            'আমাদের প্রশিক্ষিত মডেল ছবিটি বিশ্লেষণ করে সম্ভাব্য রোগের পূর্বাভাস দেবে।',
        },
        {
          title: 'করণীয় সম্পর্কে জানুন',
          description:
            'ফলাফল দেখুন এবং আরও পরামর্শের জন্য এআই সহকারীকে প্রশ্ন করুন।',
        },
      ],
    },
    cta: {
      tag: 'আত্মবিশ্বাসের সঙ্গে চাষ করুন',
      title: 'উন্নত ফসল পরিচর্যার শুরু হোক সঠিক ধারণা থেকে।',
      description:
        'ক্রপভেইরা ব্যবহার করে উদ্ভিদের স্বাস্থ্য সম্পর্কে জানুন আরও সহজে।',
      button: 'ক্রপভেইরা সম্পর্কে জানুন',
    },
    footer: {
      description:
        'কৃষি বিষয়ক জ্ঞানকে সবার কাছে সহজলভ্য করতে তৈরি একটি এআই প্রযুক্তিনির্ভর প্ল্যাটফর্ম।',
      rights: 'সর্বস্বত্ব সংরক্ষিত।',
    },
  },
}

const featureIcons = [ScanLine, ShieldCheck, MessageCircle]
const stepIcons = [UploadCloud, Sparkles, CheckCircle2]

function App() {
  const [language, setLanguage] = useState('en')
  const [menuOpen, setMenuOpen] = useState(false)

  const t = translations[language]

  const navItems = [
    { label: t.nav.home, to: '/' },
    {
      label: language === 'en' ? 'Disease Detection' : 'রোগ শনাক্তকরণ',
      to: '/detect',
    },
    {
      label: language === 'en' ? 'AI Assistant' : 'এআই সহকারী',
      to: '/assistant',
    },
    {
      label: language === 'en' ? 'History' : 'ইতিহাস',
      to: '/history',
    },
    { label: t.nav.about, href: '#about' },
  ]

  const closeMenu = () => setMenuOpen(false)

  const changeLanguage = () => {
    setLanguage((previous) => previous === 'en' ? 'bn' : 'en')
    closeMenu()
  }

  return (
    <div className="app-shell">

      {/* NAVIGATION */}

      <header className="site-header">
        <div className="container navbar">

          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-icon">
              <Sprout size={25} strokeWidth={2.2} />
            </span>

            <span className="brand-name">
              Crop<span>Veyra</span>
              <small>AI AGRICULTURE</small>
            </span>
          </Link>

          <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>

            {navItems.map((item) =>
              item.to ? (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              )
            )}

            <button
              className="mobile-language"
              onClick={changeLanguage}
            >
              <Globe2 size={16} />
              {language === 'en' ? 'বাংলা' : 'English'}
            </button>

          </nav>

          <div className="nav-actions">

            <button
              className="language-button"
              onClick={changeLanguage}
              aria-label="Change language"
            >
              <Globe2 size={17} />
              {language === 'en' ? 'বাংলা' : 'English'}
            </button>

            <Link className="nav-cta" to="/detect">
              {t.nav.cta}
              <ArrowRight size={16} />
            </Link>

            <button
              className="menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>
        </div>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero-section" id="home">
          <div className="container hero-grid">

            <div className="hero-content">

              <div className="eyebrow">
                <span className="eyebrow-dot" />
                {t.hero.tag}
              </div>

              <h1>
                {t.hero.title}
                <span className="hero-highlight">
                  {t.hero.highlight}
                </span>
              </h1>

              <p className="hero-description">
                {t.hero.description}
              </p>

              <div className="hero-buttons">

                <Link to="/detect" className="primary-button">
                  {t.hero.primary}
                  <ArrowRight size={18} />
                </Link>

                <a href="#how-it-works" className="secondary-button">
                  {t.hero.secondary}
                </a>

              </div>

              <div className="hero-trust">
                <span className="trust-icon">
                  <ShieldCheck size={18} />
                </span>
                {t.hero.trust}
              </div>

            </div>

            {/* HERO VISUAL */}

            <div className="hero-visual">

              <div className="visual-orb orb-one" />
              <div className="visual-orb orb-two" />

              <div className="plant-visual-card">

                <div className="visual-card-header">
                  <div className="visual-card-brand">
                    <span className="mini-brand-icon">
                      <Leaf size={17} />
                    </span>
                    <span>CropVeyra</span>
                  </div>

                  <span className="visual-status">
                    <span />
                    {t.visual.label}
                  </span>
                </div>

                <div className="plant-illustration">

                  <div className="plant-ground" />
                  <div className="plant-stem" />

                  <div className="plant-leaf leaf-one" />
                  <div className="plant-leaf leaf-two" />
                  <div className="plant-leaf leaf-three" />
                  <div className="plant-leaf leaf-four" />
                  <div className="plant-leaf leaf-five" />

                  <div className="plant-center">
                    <Sprout size={90} strokeWidth={1.1} />
                  </div>

                </div>

                <div className="visual-card-footer">
                  <div>
                    <span>{t.visual.tag}</span>
                    <strong>{t.visual.title}</strong>
                    <small>{t.visual.subtitle}</small>
                  </div>

                  <div className="visual-check">
                    <CheckCircle2 size={25} />
                  </div>
                </div>

              </div>

              <div className="floating-card floating-top">
                <span className="floating-icon">
                  <Sparkles size={19} />
                </span>
                <div>
                  <strong>AI Powered</strong>
                  <small>Smart assistance</small>
                </div>
              </div>

              <div className="floating-card floating-bottom">
                <span className="floating-icon green-icon">
                  <MessageCircle size={19} />
                </span>
                <div>
                  <strong>AI Assistant</strong>
                  <small>Bangla + English</small>
                </div>
              </div>

              <div className="visual-decoration decoration-one" />
              <div className="visual-decoration decoration-two" />

            </div>

          </div>

          <div className="container hero-bottom">

            <div>
              <ScanLine size={19} />
              <span>Image-based plant analysis</span>
            </div>

            <div>
              <Globe2 size={19} />
              <span>Two-language assistance</span>
            </div>

            <div>
              <ShieldCheck size={19} />
              <span>Farmer-friendly guidance</span>
            </div>

          </div>
        </section>

        {/* FEATURES SECTION */}

        <section className="features-section section-padding" id="features">
          <div className="container">

            <div className="section-heading">
              <span className="section-tag">{t.features.tag}</span>

              <h2>
                {t.features.title}
                <span>{t.features.highlight}</span>
              </h2>

              <p>{t.features.description}</p>
            </div>

            <div className="feature-grid">

              {t.features.items.map((feature, index) => {
                const Icon = featureIcons[index]

                return (
                  <article className="feature-card" key={feature.title}>

                    <div className="feature-icon">
                      <Icon size={25} strokeWidth={1.8} />
                    </div>

                    <span className="feature-number">
                      0{index + 1}
                    </span>

                    <h3>{feature.title}</h3>

                    <p>{feature.description}</p>

                    <Link
                      to={index === 0 ? '/detect' : index === 2 ? '/assistant' : '/history'}
                      className="feature-link"
                    >
                      Learn more
                      <ArrowRight size={16} />
                    </Link>

                  </article>
                )
              })}

            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}

        <section className="how-section section-padding" id="how-it-works">
          <div className="container">

            <div className="section-heading">
              <span className="section-tag">{t.how.tag}</span>

              <h2>{t.how.title}</h2>

              <p>{t.how.description}</p>
            </div>

            <div className="steps-grid">

              {t.how.steps.map((step, index) => {
                const Icon = stepIcons[index]

                return (
                  <article className="step-card" key={step.title}>

                    <div className="step-top">
                      <div className="step-icon">
                        <Icon size={27} />
                      </div>

                      <span>STEP 0{index + 1}</span>
                    </div>

                    <h3>{step.title}</h3>

                    <p>{step.description}</p>

                  </article>
                )
              })}

            </div>

          </div>
        </section>

        {/* CALL TO ACTION */}

        <section className="cta-section" id="about">
          <div className="container">

            <div className="cta-card">

              <div className="cta-decoration">
                <Sprout size={160} strokeWidth={0.8} />
              </div>

              <div className="cta-content">
                <span className="cta-tag">{t.cta.tag}</span>

                <h2>{t.cta.title}</h2>

                <p>{t.cta.description}</p>

                <Link to="/detect" className="cta-button">
                  {t.cta.button}
                  <ArrowRight size={18} />
                </Link>
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="container footer-content">

          <div className="footer-brand">

            <Link to="/" className="brand">
              <span className="brand-icon">
                <Sprout size={24} />
              </span>

              <span className="brand-name">
                Crop<span>Veyra</span>
                <small>AI AGRICULTURE</small>
              </span>
            </Link>

            <p>{t.footer.description}</p>

          </div>

          <div className="footer-bottom">
            <span>
              © {new Date().getFullYear()} CropVeyra. {t.footer.rights}
            </span>

            <span className="footer-note">
              <Leaf size={15} />
              Growing a smarter future.
            </span>
          </div>

        </div>
      </footer>

    </div>
  )
}

export default App