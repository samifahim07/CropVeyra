
import { Link } from "react-router-dom";
import { Sprout, Leaf, ArrowUpRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const bn = language === "bn";

  return (
    <footer className="cv-footer">
      <div className="cv-footer-container">

        <div className="cv-footer-main">

          <div className="cv-footer-brand">
            <Link to="/" className="cv-brand">
              <span className="cv-brand-icon">
                <Sprout size={26} />
              </span>
              <span className="cv-brand-text">
                CropVeyra <span>AI</span>
              </span>
            </Link>

            <p>
              {bn
                ? "কৃষি বিষয়ক জ্ঞানকে সবার কাছে সহজলভ্য করতে তৈরি একটি এআই প্রযুক্তিনির্ভর প্ল্যাটফর্ম।"
                : "An AI-powered platform making agricultural knowledge more accessible and useful for everyone."}
            </p>
          </div>

          <div className="cv-footer-links">
            <h4>{bn ? "দ্রুত লিংক" : "Quick Links"}</h4>
            <Link to="/">{bn ? "হোম" : "Home"}</Link>
            <Link to="/detect">{bn ? "রোগ শনাক্তকরণ" : "Detection"}</Link>
            <Link to="/assistant">{bn ? "এআই সহকারী" : "AI Assistant"}</Link>
            <Link to="/history">{bn ? "ইতিহাস" : "History"}</Link>
          </div>

          <div className="cv-footer-links">
            <h4>{bn ? "CropVeyra" : "Explore"}</h4>
            <Link to="/about">
              {bn ? "আমাদের সম্পর্কে" : "About Us"}
            </Link>
            <Link to="/detect">
              {bn ? "শুরু করুন" : "Get Started"}
              <ArrowUpRight size={14} />
            </Link>
          </div>

        </div>

        <div className="cv-footer-bottom">
          <span>
            © {new Date().getFullYear()} CropVeyra AI.{" "}
            {bn ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}
          </span>

          <span className="cv-footer-note">
            <Leaf size={16} />
            {bn ? "স্মার্ট কৃষির পথে" : "Growing a smarter future"}
          </span>
        </div>

      </div>
    </footer>
  );
}
