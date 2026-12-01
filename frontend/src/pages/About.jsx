
import { Link } from "react-router-dom";
import {
  Sprout,
  Leaf,
  ScanSearch,
  MessageCircle,
  BrainCircuit,
  ShieldCheck,
  Target,
  Eye,
  Microscope,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Database,
  Layers,
  Camera,
  FlaskConical,
  Cpu,
  ChevronRight,
  HeartHandshake,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import "./About.css";

const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

function localNumber(value, isBangla) {
  if (!isBangla) return String(value);

  return String(value).replace(
    /\d/g,
    (digit) => banglaDigits[Number(digit)]
  );
}

export default function AboutCropVeyra() {
  const { language } = useLanguage();
  const bn = language === "bn";

  const content = {
    en: {
      eyebrow: "SMART AGRICULTURE • BETTER TOMORROW",
      title: "Growing a Smarter Future for Agriculture",
      highlight: "Powered by AI.",
      heroDesc:
        "CropVeyra AI is designed to make plant disease recognition easier, faster and more accessible for farmers through artificial intelligence.",
      detect: "Explore Disease Detection",
      assistant: "Meet AI Assistant",
      trust: ["AI Powered", "Research Based", "Bilingual"],
      heroImageAlt:
        "Rice leaf showing visible disease symptoms in a green field",
      storyImageAlt:
        "A farmer checking crops in a green agricultural field",
      storyTag: "OUR STORY",
      storyTitle: "Technology That Understands Agriculture",
      storyDesc:
        "Agriculture is the backbone of Bangladesh. But identifying plant diseases at an early stage is not always easy. Many farmers lack access to quick and reliable agricultural guidance.",
      storyDesc2:
        "CropVeyra AI was developed to bridge this gap by combining computer vision, machine learning and accessible agricultural assistance in one platform.",
      storyPoints: [
        "Making plant disease recognition accessible",
        "Supporting farmers with AI-powered insights",
        "Bringing technology closer to rural agriculture",
      ],
      missionTag: "OUR PURPOSE",
      missionTitle: "What Drives Us",
      missionDesc:
        "We believe technology should solve real-world problems. Our goal is to make intelligent agricultural support easier to access.",
      visionTitle: "Our Vision",
      visionDesc:
        "A future where every farmer can access useful agricultural technology and make more informed decisions about crop health.",
      missionCardTitle: "Our Mission",
      missionCardDesc:
        "To develop accessible AI-powered tools that help identify plant diseases and provide practical agricultural guidance.",
      techTag: "OUR TECHNOLOGY",
      techTitle: "Intelligence Behind CropVeyra",
      techDesc:
        "Our platform combines deep learning and uncertainty-aware semi-supervised learning to support plant disease recognition.",
      technologies: [
        {
          title: "ResNet-18",
          desc: "A pretrained convolutional neural network used for image-based plant disease classification.",
        },
        {
          title: "Semi-Supervised Learning",
          desc: "Combines labeled images with carefully selected pseudo-labeled data.",
        },
        {
          title: "Uncertainty Awareness",
          desc: "Uses prediction confidence and uncertainty to guide pseudo-label selection and weighting.",
        },
        {
          title: "Computer Vision",
          desc: "Analyzes visual patterns in uploaded plant images to identify possible diseases.",
        },
      ],
      featuresTag: "WHAT WE OFFER",
      featuresTitle: "One Platform, Multiple Possibilities",
      featuresDesc:
        "CropVeyra brings essential agricultural AI tools together in one simple platform.",
      features: [
        {
          title: "AI Disease Detection",
          desc: "Upload a plant image and receive possible disease predictions with confidence scores.",
        },
        {
          title: "AI Agricultural Assistant",
          desc: "Ask farming questions and receive helpful agricultural guidance.",
        },
        {
          title: "Bilingual Experience",
          desc: "Designed to support both Bangla and English interactions.",
        },
        {
          title: "Prediction Insights",
          desc: "Explore the top three model predictions and compare possible results.",
        },
      ],
      processTag: "HOW IT WORKS",
      processTitle: "From Plant Image to AI Insights",
      processDesc:
        "A simple process designed to make plant disease analysis easier.",
      steps: [
        ["01", "Upload Image", "Choose a clear image of an affected plant leaf."],
        ["02", "AI Analysis", "Our ResNet-18 model analyzes the image."],
        ["03", "View Predictions", "Explore the most likely disease predictions."],
        ["04", "Get Guidance", "Use the AI Assistant for further agricultural guidance."],
      ],
      researchTag: "RESEARCH & INNOVATION",
      researchTitle: "Built Through Research and Experimentation",
      researchDesc:
        "CropVeyra explores how deep learning and uncertainty-aware pseudo-labeling can improve plant disease recognition using labeled and unlabeled image data.",
      researchPoints: [
        "PlantVillage RGB image dataset",
        "ResNet-18 based classification",
        "Uncertainty-aware pseudo-label selection",
        "Weighted semi-supervised training",
      ],
      responsibilityTag: "RESPONSIBLE AI",
      responsibilityTitle: "AI Support, Informed Decisions",
      responsibilityDesc:
        "CropVeyra provides AI-generated predictions and agricultural information. Predictions are not a substitute for professional agricultural diagnosis. Always consider field conditions and consult an agricultural expert when necessary.",
      ctaTitle: "Let's Grow a Healthier Future Together",
      ctaDesc:
        "Explore intelligent plant disease detection and discover how AI can support better agricultural decisions.",
      ctaButton: "Try CropVeyra AI",
      footerNote: "Smart Agriculture. Better Possibilities.",
    },

    bn: {
      eyebrow: "স্মার্ট কৃষি • উন্নত আগামীর প্রত্যাশা",
      title: "কৃষির ভবিষ্যৎ হোক আরও স্মার্ট",
      highlight: "কৃত্রিম বুদ্ধিমত্তার শক্তিতে।",
      heroDesc:
        "CropVeyra AI এমন একটি প্রযুক্তিনির্ভর প্ল্যাটফর্ম, যা কৃত্রিম বুদ্ধিমত্তার মাধ্যমে গাছের রোগ শনাক্তকরণকে আরও সহজ, দ্রুত ও কৃষকের কাছে সহজলভ্য করতে কাজ করছে।",
      detect: "রোগ শনাক্তকরণ দেখুন",
      assistant: "এআই সহকারীর সাথে কথা বলুন",
      trust: ["এআই প্রযুক্তিনির্ভর", "গবেষণাভিত্তিক", "দ্বিভাষিক সুবিধা"],
      heroImageAlt: "সবুজ ধানক্ষেতে রোগের লক্ষণযুক্ত ধানের পাতা",
      storyImageAlt: "সবুজ কৃষিক্ষেতে ফসল পর্যবেক্ষণ করছেন একজন কৃষক",
      storyTag: "আমাদের গল্প",
      storyTitle: "কৃষিকে বুঝতে সাহায্য করে প্রযুক্তি",
      storyDesc:
        "বাংলাদেশের অর্থনীতি ও মানুষের জীবনে কৃষির গুরুত্ব অপরিসীম। কিন্তু গাছের রোগ প্রাথমিক পর্যায়ে শনাক্ত করা সবসময় সহজ নয়। অনেক কৃষকের কাছে দ্রুত ও নির্ভরযোগ্য কৃষি পরামর্শ পাওয়ার সুযোগও সীমিত।",
      storyDesc2:
        "এই সমস্যার সমাধানে কম্পিউটার ভিশন, মেশিন লার্নিং এবং সহজলভ্য কৃষি সহায়তাকে এক প্ল্যাটফর্মে নিয়ে আসার লক্ষ্যেই CropVeyra AI তৈরি করা হয়েছে।",
      storyPoints: [
        "গাছের রোগ শনাক্তকরণ সহজলভ্য করা",
        "কৃত্রিম বুদ্ধিমত্তার মাধ্যমে কৃষকদের সহায়তা করা",
        "গ্রামীণ কৃষির কাছে প্রযুক্তিকে পৌঁছে দেওয়া",
      ],
      missionTag: "আমাদের উদ্দেশ্য",
      missionTitle: "যে লক্ষ্য আমাদের এগিয়ে নেয়",
      missionDesc:
        "আমরা বিশ্বাস করি প্রযুক্তি মানুষের বাস্তব সমস্যার সমাধানে কাজে আসা উচিত। আমাদের লক্ষ্য কৃষকদের জন্য বুদ্ধিমান কৃষি সহায়তা সহজলভ্য করা।",
      visionTitle: "আমাদের স্বপ্ন",
      visionDesc:
        "এমন একটি ভবিষ্যৎ, যেখানে প্রত্যেক কৃষক প্রয়োজনীয় কৃষি প্রযুক্তি ব্যবহার করে ফসলের স্বাস্থ্য সম্পর্কে আরও সচেতন সিদ্ধান্ত নিতে পারবেন।",
      missionCardTitle: "আমাদের লক্ষ্য",
      missionCardDesc:
        "গাছের রোগ শনাক্তকরণ এবং প্রয়োজনীয় কৃষি পরামর্শের জন্য সহজলভ্য কৃত্রিম বুদ্ধিমত্তানির্ভর সমাধান তৈরি করা।",
      techTag: "আমাদের প্রযুক্তি",
      techTitle: "CropVeyra-এর প্রযুক্তিগত ভিত্তি",
      techDesc:
        "আমাদের প্ল্যাটফর্মে ডিপ লার্নিং এবং অনিশ্চয়তা-সচেতন আংশিক তত্ত্বাবধানভিত্তিক শেখার পদ্ধতি ব্যবহার করে গাছের রোগ শনাক্তকরণে সহায়তা করা হয়।",
      technologies: [
        {
          title: "ResNet-18",
          desc: "গাছের ছবির মাধ্যমে রোগ শনাক্তকরণের জন্য ব্যবহৃত পূর্বপ্রশিক্ষিত কনভল্যুশনাল নিউরাল নেটওয়ার্ক।",
        },
        {
          title: "আংশিক তত্ত্বাবধানভিত্তিক শেখা",
          desc: "লেবেলযুক্ত ছবির পাশাপাশি সতর্কভাবে নির্বাচিত ছদ্ম-লেবেলযুক্ত তথ্য ব্যবহার করা হয়।",
        },
        {
          title: "অনিশ্চয়তা সচেতনতা",
          desc: "ছদ্ম-লেবেল নির্বাচন ও গুরুত্ব নির্ধারণে মডেলের আত্মবিশ্বাস এবং অনিশ্চয়তা বিবেচনা করা হয়।",
        },
        {
          title: "কম্পিউটার ভিশন",
          desc: "আপলোড করা গাছের ছবির দৃশ্যমান বৈশিষ্ট্য বিশ্লেষণ করে সম্ভাব্য রোগ শনাক্ত করা হয়।",
        },
      ],
      featuresTag: "আমাদের সুবিধাসমূহ",
      featuresTitle: "এক প্ল্যাটফর্মে নানা সম্ভাবনা",
      featuresDesc:
        "প্রয়োজনীয় কৃষি প্রযুক্তির সুবিধাগুলো একটি সহজ প্ল্যাটফর্মে নিয়ে এসেছে CropVeyra।",
      features: [
        {
          title: "এআই রোগ শনাক্তকরণ",
          desc: "গাছের ছবি আপলোড করে সম্ভাব্য রোগ এবং মডেলের আত্মবিশ্বাসের স্কোর দেখুন।",
        },
        {
          title: "এআই কৃষি সহকারী",
          desc: "কৃষি বিষয়ে প্রশ্ন করুন এবং প্রয়োজনীয় পরামর্শ জানুন।",
        },
        {
          title: "দ্বিভাষিক সুবিধা",
          desc: "বাংলা ও ইংরেজি উভয় ভাষায় ব্যবহার করার সুবিধা।",
        },
        {
          title: "বিশ্লেষণ ও ফলাফল",
          desc: "মডেলের শীর্ষ তিনটি সম্ভাব্য ফলাফল তুলনা করে দেখুন।",
        },
      ],
      processTag: "যেভাবে কাজ করে",
      processTitle: "গাছের ছবি থেকে এআই বিশ্লেষণ",
      processDesc:
        "গাছের রোগ সম্পর্কে ধারণা পেতে একটি সহজ প্রক্রিয়া অনুসরণ করুন।",
      steps: [
        ["০১", "ছবি আপলোড", "আক্রান্ত পাতার একটি পরিষ্কার ছবি নির্বাচন করুন।"],
        ["০২", "এআই বিশ্লেষণ", "আমাদের ResNet-18 মডেল ছবিটি বিশ্লেষণ করবে।"],
        ["০৩", "ফলাফল দেখুন", "সম্ভাব্য রোগের ফলাফলগুলো দেখে নিন।"],
        ["০৪", "পরামর্শ নিন", "আরও কৃষি পরামর্শের জন্য এআই সহকারীর সাহায্য নিন।"],
      ],
      researchTag: "গবেষণা ও উদ্ভাবন",
      researchTitle: "গবেষণা ও পরীক্ষার মাধ্যমে তৈরি",
      researchDesc:
        "লেবেলযুক্ত ও লেবেলবিহীন ছবির তথ্য ব্যবহার করে ডিপ লার্নিং এবং অনিশ্চয়তা-সচেতন ছদ্ম-লেবেলিং কীভাবে রোগ শনাক্তকরণে সহায়তা করতে পারে, CropVeyra সেই প্রযুক্তি নিয়ে কাজ করছে।",
      researchPoints: [
        "PlantVillage RGB ছবির ডেটাসেট",
        "ResNet-18 ভিত্তিক শ্রেণিবিন্যাস",
        "অনিশ্চয়তা-সচেতন ছদ্ম-লেবেল নির্বাচন",
        "ওজন-নির্ধারিত আংশিক তত্ত্বাবধানভিত্তিক প্রশিক্ষণ",
      ],
      responsibilityTag: "দায়িত্বশীল এআই ব্যবহার",
      responsibilityTitle: "এআই সহায়তা, সচেতন সিদ্ধান্ত",
      responsibilityDesc:
        "CropVeyra কৃত্রিম বুদ্ধিমত্তার মাধ্যমে সম্ভাব্য ফলাফল ও কৃষি তথ্য প্রদান করে। এই ফলাফল বিশেষজ্ঞের মাধ্যমে কৃষি রোগ নির্ণয়ের বিকল্প নয়। প্রয়োজন অনুযায়ী মাঠের পরিস্থিতি বিবেচনা করুন এবং কৃষি বিশেষজ্ঞের পরামর্শ নিন।",
      ctaTitle: "আসুন, একসাথে গড়ে তুলি সুস্থ কৃষির ভবিষ্যৎ",
      ctaDesc:
        "গাছের রোগ শনাক্তকরণে আধুনিক প্রযুক্তি ব্যবহার করুন এবং কৃষিতে আরও সচেতন সিদ্ধান্ত গ্রহণে কৃত্রিম বুদ্ধিমত্তার সহায়তা নিন।",
      ctaButton: "CropVeyra AI ব্যবহার করুন",
      footerNote: "স্মার্ট কৃষি। উন্নত সম্ভাবনা।",
    },
  };

  const t = content[bn ? "bn" : "en"];

  const featureIcons = [
    ScanSearch,
    MessageCircle,
    Globe2,
    Layers,
  ];

  const techIcons = [
    BrainCircuit,
    Database,
    ShieldCheck,
    Microscope,
  ];

  const stepIcons = [
    Camera,
    Cpu,
    ScanSearch,
    HeartHandshake,
  ];

  return (
    <div className="cv-about-page">

      {/* HERO */}
      <section className="cv-about-hero">
        <div className="cv-about-shell cv-about-hero-grid">

          <div className="cv-about-hero-copy">
            <span className="cv-about-eyebrow">
              <Sprout size={15} />
              {t.eyebrow}
            </span>

            <h1>
              {t.title}
              <span>{t.highlight}</span>
            </h1>

            <p>{t.heroDesc}</p>

            <div className="cv-about-hero-actions">
              <Link to="/detect" className="cv-about-btn primary">
                {t.detect}
                <ArrowRight size={17} />
              </Link>

              <Link to="/assistant" className="cv-about-btn secondary">
                <MessageCircle size={17} />
                {t.assistant}
              </Link>
            </div>

            <div className="cv-about-hero-trust">
              {t.trust.map((item) => (
                <span key={item}>
                  <CheckCircle2 size={16} />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* CLEAN HERO IMAGE */}
          <div className="cv-about-hero-art">
            <img
              className="cv-about-hero-image"
              src="/images/ai-powered-rice-disease-analysis.png"
              alt={t.heroImageAlt}
            />
          </div>

        </div>
      </section>

      {/* OUR STORY */}
      <section className="cv-about-section cv-about-story-section">
        <div className="cv-about-shell cv-about-story-grid">

          {/* CLEAN FARMER IMAGE */}
          <div className="cv-about-story-visual">
            <div className="cv-about-story-image">
              <img
                src="/images/smart-farming-in-bangladesh.png"
                alt={t.storyImageAlt}
              />
            </div>
          </div>

          <div className="cv-about-story-content">
            <span className="cv-about-section-tag">
              <Leaf size={16} />
              {t.storyTag}
            </span>

            <h2>{t.storyTitle}</h2>
            <p>{t.storyDesc}</p>
            <p>{t.storyDesc2}</p>

            <div className="cv-about-story-points">
              {t.storyPoints.map((point) => (
                <div key={point}>
                  <CheckCircle2 size={18} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="cv-about-purpose">
        <div className="cv-about-shell">

          <div className="cv-about-centered-heading">
            <span className="cv-about-section-tag">
              <Target size={16} />
              {t.missionTag}
            </span>

            <h2>{t.missionTitle}</h2>
            <p>{t.missionDesc}</p>
          </div>

          <div className="cv-about-purpose-grid">

            <article className="cv-about-purpose-card">
              <div className="purpose-icon">
                <Target size={27} />
              </div>

              <span>
                {localNumber(1, bn).padStart(2, bn ? "০" : "0")}
              </span>

              <h3>{t.missionCardTitle}</h3>
              <p>{t.missionCardDesc}</p>
            </article>

            <article className="cv-about-purpose-card featured">
              <div className="purpose-icon">
                <Eye size={27} />
              </div>

              <span>
                {localNumber(2, bn).padStart(2, bn ? "০" : "0")}
              </span>

              <h3>{t.visionTitle}</h3>
              <p>{t.visionDesc}</p>
            </article>

          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="cv-about-technology">
        <div className="cv-about-shell">

          <div className="cv-about-centered-heading light">
            <span className="cv-about-section-tag">
              <Cpu size={16} />
              {t.techTag}
            </span>

            <h2>{t.techTitle}</h2>
            <p>{t.techDesc}</p>
          </div>

          <div className="cv-about-tech-grid">
            {t.technologies.map((item, index) => {
              const Icon = techIcons[index];

              return (
                <article
                  className="cv-about-tech-card"
                  key={item.title}
                >
                  <div className="tech-icon">
                    <Icon size={25} />
                  </div>

                  <span>
                    {localNumber(index + 1, bn).padStart(
                      2,
                      bn ? "০" : "0"
                    )}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="cv-about-section">
        <div className="cv-about-shell">

          <div className="cv-about-centered-heading">
            <span className="cv-about-section-tag">
              <Layers size={16} />
              {t.featuresTag}
            </span>

            <h2>{t.featuresTitle}</h2>
            <p>{t.featuresDesc}</p>
          </div>

          <div className="cv-about-feature-grid">
            {t.features.map((item, index) => {
              const Icon = featureIcons[index];

              return (
                <article
                  className="cv-about-feature-card"
                  key={item.title}
                >
                  <div className="feature-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>

                  <span className="feature-number">
                    {localNumber(index + 1, bn).padStart(
                      2,
                      bn ? "০" : "0"
                    )}
                  </span>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="cv-about-process">
        <div className="cv-about-shell">

          <div className="cv-about-centered-heading">
            <span className="cv-about-section-tag">
              <Layers size={16} />
              {t.processTag}
            </span>

            <h2>{t.processTitle}</h2>
            <p>{t.processDesc}</p>
          </div>

          <div className="cv-about-steps">
            {t.steps.map(([number, title, desc], index) => {
              const Icon = stepIcons[index];

              return (
                <article
                  className="cv-about-step"
                  key={number}
                >
                  <div className="step-number">{number}</div>

                  <div className="step-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{title}</h3>
                  <p>{desc}</p>

                  {index !== 3 && (
                    <ChevronRight
                      className="step-arrow"
                      size={20}
                    />
                  )}
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* RESEARCH */}
      <section className="cv-about-research">
        <div className="cv-about-shell cv-about-research-grid">

          <div>
            <span className="cv-about-section-tag">
              <FlaskConical size={16} />
              {t.researchTag}
            </span>

            <h2>{t.researchTitle}</h2>
            <p>{t.researchDesc}</p>
          </div>

          <div className="cv-about-research-list">
            {t.researchPoints.map((point) => (
              <div key={point}>
                <CheckCircle2 size={19} />
                <span>{point}</span>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* RESPONSIBLE AI */}
      <section className="cv-about-responsible">
        <div className="cv-about-shell cv-about-responsible-card">

          <div className="responsible-icon">
            <ShieldCheck size={30} />
          </div>

          <div>
            <span>{t.responsibilityTag}</span>
            <h3>{t.responsibilityTitle}</h3>
            <p>{t.responsibilityDesc}</p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cv-about-cta">
        <div className="cv-about-shell">

          <div className="cv-about-cta-card">
            <div className="cta-decoration">
              <Sprout size={90} />
            </div>

            <span className="cta-tag">
              <HeartHandshake size={17} />
              CropVeyra AI
            </span>

            <h2>{t.ctaTitle}</h2>
            <p>{t.ctaDesc}</p>

            <Link
              to="/detect"
              className="cv-about-btn cta-button"
            >
              {t.ctaButton}
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="cv-about-bottom-note">
            <Leaf size={16} />
            {t.footerNote}
          </div>

        </div>
      </section>

    </div>
  );
}
