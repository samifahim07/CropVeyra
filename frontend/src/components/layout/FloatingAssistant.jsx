
import { useState } from "react";
import { useLocation } from "react-router-dom";
import AIAssistant from "../../pages/AIAssistant.jsx";
import "./FloatingAssistant.css";

export default function FloatingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const { pathname } = useLocation();

  // Do not show floating chatbot on the full assistant page
  if (pathname === "/assistant") return null;

  return (
    <div className="cv-floating-assistant">

      {/* CHATBOT PANEL */}
      <section
        className={`cv-floating-assistant-panel ${
          isOpen ? "is-open" : ""
        }`}
        role="dialog"
        aria-label="CropVeyra AI Assistant"
        aria-hidden={!isOpen}
      >
        <AIAssistant
          compact
          onClose={() => setIsOpen(false)}
        />
      </section>

      {/* FLOATING LOGO BUTTON */}
      <button
        type="button"
        className="cv-floating-assistant-launcher"
        onClick={() => setIsOpen((previous) => !previous)}
        aria-label={
          isOpen
            ? "Close CropVeyra AI"
            : "Open CropVeyra AI"
        }
        aria-expanded={isOpen}
        title="CropVeyra AI"
      >
        <img
          src="/images/cropveyra-logo.webp"
          alt="CropVeyra AI"
        />

        <span className="cv-floating-assistant-dot" />
      </button>

    </div>
  );
}
