
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  Leaf,
  ScanLine,
  MessageCircle,
  Sprout,
  ShieldCheck,
  UploadCloud,
  Languages,
  Lightbulb,
  HeartHandshake,
  Target,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

import diseaseImage from "../assets/ai_powered_rice_disease_analysis.png";
import farmerImage from "../assets/smart_farming_in_bangladesh.png";

import "./AboutPage.css";

/* =========================================
   COMPLETE ENGLISH + BANGLA CONTENT
========================================= */

const content = {
  en: {
    hero: {
      badge: "SMART AGRICULTURE • BETTER TOMORROW",
      title: "Growing a Smarter Future for Agriculture",
      highlight: "Powered by AI.",
      description:
        "CropVeyra AI helps farmers understand plant health through simple leaf-image analysis and accessible agricultural guidance.",
      detect: "Explore Disease Detection",
      assistant: "Meet AI Assistant",
      points: ["AI Powered", "Farmer Friendly", "Bilingual Support"],
    },

    visual: {
      title: "Plant Health Support",
      subtitle: "Smart agricultural assistance",
      items: [
        "Leaf Image Analysis",
        "Possible Disease Insights",
        "Practical Farming Guidance",
      ],
      note: "A smarter way to care for your crops",
    },

    benefits: [
      {
        title: "Easy Photo Upload",
        description: "Start with a clear photo of your plant leaf.",
      },
      {
        title: "AI-Powered Insights",
        description: "Explore possible plant health conditions.",
      },
      {
        title: "Bangla Support",
        description: "Get agricultural guidance in your language.",
      },
      {
        title: "Farmer Focused",
        description: "Simple and practical information for everyone.",
      },
    ],

    story: {
      tag: "OUR STORY",
      title: "Technology That Understands Agriculture",
      description:
        "Agriculture is the backbone of Bangladesh. Yet identifying plant diseases at an early stage is not always easy. Many farmers lack access to quick and reliable agricultural guidance.",
      description2:
        "CropVeyra AI was developed to help bridge this gap by bringing image-based plant disease insights and accessible agricultural assistance together in one platform.",
      imageTag: "Innovation for Agriculture",
      bullets: [
        "Making plant disease information easier to access",
        "Supporting farmers with AI-powered insights",
        "Bringing technology closer to rural agriculture",
      ],
    },

    purpose: {
      tag: "OUR PURPOSE",
      title: "Making Plant Care Easier for Everyone",
      description:
        "Our goal is to make useful agricultural information more accessible through simple technology.",
      cards: [
        {
          title: "Accessible Technology",
          description:
            "A simple platform that helps people explore plant health without complicated steps.",
        },
        {
          title: "Farmer First",
          description:
            "Designed with the everyday needs of farmers and agricultural communities in mind.",
        },
        {
          title: "Responsible AI",
          description:
            "AI predictions offer helpful insights, while expert agricultural advice remains important.",
        },
      ],
    },

    cta: {
      title: "Let's Grow a Healthier Future Together",
      description:
        "Explore CropVeyra AI and take a smarter approach to understanding your crops.",
      detect: "Try Disease Detection",
      assistant: "Ask AI Assistant",
    },
  },

  bn: {
    hero: {
      badge: "স্মার্ট কৃষি • উন্নত আগামী",
      title: "কৃষির জন্য গড়ে তুলি আরও স্মার্ট ভবিষ্যৎ",
      highlight: "এআই প্রযুক্তির সহায়তায়।",
      description:
        "পাতার ছবি বিশ্লেষণ এবং সহজ কৃষি পরামর্শের মাধ্যমে CropVeyra AI কৃষকদের গাছের স্বাস্থ্য বুঝতে সহায়তা করে।",
      detect: "গাছের রোগ শনাক্ত করুন",
      assistant: "এআই সহকারীর সাথে কথা বলুন",
      points: ["এআই প্রযুক্তি", "কৃষকবান্ধব", "বাংলা ও ইংরেজি"],
    },

    visual: {
      title: "গাছের স্বাস্থ্য সহায়তা",
      subtitle: "স্মার্ট কৃষি প্রযুক্তির সহায়তা",
      items: [
        "পাতার ছবি বিশ্লেষণ",
        "সম্ভাব্য রোগ সম্পর্কে ধারণা",
        "ব্যবহারিক কৃষি পরামর্শ",
      ],
      note: "ফসলের যত্নে আরও স্মার্ট সমাধান",
    },

    benefits: [
      {
        title: "সহজে ছবি আপলোড",
        description: "গাছের পাতার একটি পরিষ্কার ছবি দিন।",
      },
      {
        title: "এআই বিশ্লেষণ",
        description: "গাছের সম্ভাব্য স্বাস্থ্য সমস্যা সম্পর্কে জানুন।",
      },
      {
        title: "বাংলায় পরামর্শ",
        description: "নিজের ভাষায় প্রয়োজনীয় কৃষি পরামর্শ পান।",
      },
      {
        title: "কৃষকবান্ধব",
        description: "সবার জন্য সহজ ও ব্যবহারিক তথ্য।",
      },
    ],

    story: {
      tag: "আমাদের গল্প",
      title: "কৃষিকে বোঝে এমন প্রযুক্তি",
      description:
        "বাংলাদেশের অর্থনীতির অন্যতম প্রধান ভিত্তি কৃষি। কিন্তু গাছের রোগ প্রাথমিক পর্যায়ে শনাক্ত করা সবসময় সহজ নয়। অনেক কৃষক দ্রুত ও নির্ভরযোগ্য কৃষি পরামর্শ পাওয়ার সুযোগ পান না।",
      description2:
        "এই সমস্যা কিছুটা সহজ করার লক্ষ্যেই CropVeyra AI তৈরি করা হয়েছে। একটি প্ল্যাটফর্মে গাছের ছবিভিত্তিক রোগ শনাক্তকরণ এবং সহজলভ্য কৃষি সহায়তা নিয়ে আসাই আমাদের উদ্দেশ্য।",
      imageTag: "কৃষিতে নতুন প্রযুক্তি",
      bullets: [
        "গাছের রোগ সম্পর্কে সহজে তথ্য পাওয়ার সুযোগ",
        "এআই প্রযুক্তির মাধ্যমে কৃষকদের সহায়তা",
        "গ্রামীণ কৃষির আরও কাছে প্রযুক্তি পৌঁছে দেওয়া",
      ],
    },

    purpose: {
      tag: "আমাদের লক্ষ্য",
      title: "সবার জন্য গাছের পরিচর্যা সহজ করা",
      description:
        "সহজ প্রযুক্তির মাধ্যমে প্রয়োজনীয় কৃষি তথ্য সবার কাছে পৌঁছে দেওয়াই আমাদের লক্ষ্য।",
      cards: [
        {
          title: "সহজ প্রযুক্তি",
          description:
            "জটিল পদ্ধতি ছাড়াই গাছের স্বাস্থ্য সম্পর্কে ধারণা পাওয়ার সহজ প্ল্যাটফর্ম।",
        },
        {
          title: "কৃষকই অগ্রাধিকার",
          description:
            "কৃষক ও কৃষিনির্ভর মানুষের দৈনন্দিন প্রয়োজনের কথা মাথায় রেখে তৈরি।",
        },
        {
          title: "দায়িত্বশীল এআই",
          description:
            "এআই সম্ভাব্য রোগ সম্পর্কে ধারণা দেয়। প্রয়োজনে কৃষি বিশেষজ্ঞের পরামর্শ নেওয়া জরুরি।",
        },
      ],
    },

    cta: {
      title: "আসুন, একসাথে গড়ে তুলি সুস্থ কৃষির ভবিষ্যৎ",
      description:
        "CropVeyra AI ব্যবহার করে আপনার ফসলের স্বাস্থ্য বুঝতে আরও স্মার্ট পদ্ধতি গ্রহণ করুন।",
      detect: "রোগ শনাক্ত করে দেখুন",
      assistant: "এআই সহকারীকে জিজ্ঞাসা করুন",
    },
  },
};

const benefitIcons = [
  UploadCloud,
  ScanLine,
  Languages,
  Sprout,
];

const purposeIcons = [
  Lightbulb,
  HeartHandshake,
  ShieldCheck,
];

/* =========================================
   ABOUT CROPVEYRA PAGE
========================================= */

export default function AboutPage() {
  const { language } = useLanguage();

  const bn = language === "bn";
  const t = content[bn ? "bn" : "en"];

  return (
    <main className="cv-about-page">

      {/* =================================
          HERO SECTION
      ================================= */}

      <section className="cv-about-hero">

        <div className="cv-about-shell">

          <div className="cv-about-hero-grid">

            <div className="cv-about-hero-content">

              <div className="cv-about-badge">
                <Sprout size={16} />
                {t.hero.badge}
              </div>

              <h1>
                {t.hero.title}
                <span>{t.hero.highlight}</span>
              </h1>

              <p className="cv-about-hero-description">
                {t.hero.description}
              </p>

              <div className="cv-about-actions">

                <Link
                  to="/detect"
                  className="cv-about-primary-button"
                >
                  {t.hero.detect}
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/assistant"
                  className="cv-about-secondary-button"
                >
                  <MessageCircle size={18} />
                  {t.hero.assistant}
                </Link>

              </div>

              <div className="cv-about-trust-points">

                {t.hero.points.map((point, index) => (
                  <span key={index}>
                    <CheckCircle2 size={16} />
                    {point}
                  </span>
                ))}

              </div>

            </div>

            {/* HERO IMAGE */}

            <div className="cv-about-hero-art">

              <img
                src={diseaseImage}
                alt={
                  bn
                    ? "ধানক্ষেতে রোগাক্রান্ত পাতা"
                    : "A diseased rice leaf in a green paddy field"
                }
              />

              {/* Covers the original English text in the image */}

              <div className="cv-about-visual-panel">

                <div className="cv-about-panel-brand">
                  <span>
                    <Sprout size={23} />
                  </span>

                  <div>
                    <strong>CropVeyra AI</strong>
                    <small>{t.visual.subtitle}</small>
                  </div>
                </div>

                <div className="cv-about-panel-divider" />

                <h3>{t.visual.title}</h3>

                <div className="cv-about-panel-items">

                  {t.visual.items.map((item, index) => (
                    <div
                      className="cv-about-panel-item"
                      key={index}
                    >
                      <CheckCircle2 size={17} />
                      <span>{item}</span>
                    </div>
                  ))}

                </div>

                <p className="cv-about-panel-note">
                  <Leaf size={14} />
                  {t.visual.note}
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================
          BENEFIT STRIP
      ================================= */}

      <section className="cv-about-benefits">

        <div className="cv-about-shell">

          <div className="cv-about-benefit-grid">

            {t.benefits.map((item, index) => {

              const Icon = benefitIcons[index];

              return (
                <div
                  className="cv-about-benefit"
                  key={index}
                >
                  <div className="cv-about-benefit-icon">
                    <Icon size={25} />
                  </div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* =================================
          OUR STORY SECTION
      ================================= */}

      <section className="cv-about-story">

        <div className="cv-about-shell">

          <div className="cv-about-story-grid">

            {/* FARMER IMAGE */}

            <div className="cv-about-story-image">

              <img
                src={farmerImage}
                alt={
                  bn
                    ? "সবজিক্ষেতে স্মার্টফোন ব্যবহার করছেন একজন কৃষক"
                    : "A farmer using a smartphone in a vegetable field"
                }
              />

              {/* Covers original English image labels */}

              <div className="cv-about-story-image-tag">
                <Lightbulb size={19} />
                {t.story.imageTag}
              </div>

              <div className="cv-about-story-image-brand">
                <Sprout size={20} />
                CropVeyra AI
              </div>

            </div>

            {/* STORY CONTENT */}

            <div className="cv-about-story-content">

              <div className="cv-about-section-label">
                <Leaf size={16} />
                {t.story.tag}
              </div>

              <h2>{t.story.title}</h2>

              <p>{t.story.description}</p>

              <p>{t.story.description2}</p>

              <div className="cv-about-story-points">

                {t.story.bullets.map((item, index) => (
                  <div key={index}>
                    <CheckCircle2 size={19} />
                    <span>{item}</span>
                  </div>
                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =================================
          OUR PURPOSE
      ================================= */}

      <section className="cv-about-purpose">

        <div className="cv-about-shell">

          <div className="cv-about-purpose-heading">

            <div className="cv-about-section-label">
              <Target size={17} />
              {t.purpose.tag}
            </div>

            <h2>{t.purpose.title}</h2>

            <p>{t.purpose.description}</p>

          </div>

          <div className="cv-about-purpose-grid">

            {t.purpose.cards.map((item, index) => {

              const Icon = purposeIcons[index];

              return (
                <div
                  className="cv-about-purpose-card"
                  key={index}
                >

                  <div className="cv-about-purpose-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>

                  <p>{item.description}</p>

                </div>
              );
            })}

          </div>

        </div>

      </section>

      {/* =================================
          FINAL CTA
      ================================= */}

      <section className="cv-about-cta">

        <div className="cv-about-shell">

          <div className="cv-about-cta-inner">

            <div className="cv-about-cta-icon">
              <Sprout size={31} />
            </div>

            <h2>{t.cta.title}</h2>

            <p>{t.cta.description}</p>

            <div className="cv-about-actions">

              <Link
                to="/detect"
                className="cv-about-cta-button"
              >
                {t.cta.detect}
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/assistant"
                className="cv-about-cta-secondary"
              >
                {t.cta.assistant}
              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
