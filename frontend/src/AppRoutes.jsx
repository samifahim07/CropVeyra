
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import HomePage from "./pages/HomePage.jsx";
import DiseaseDetection from "./pages/DiseaseDetection.jsx";
import AIAssistant from "./pages/AIAssistant.jsx";
import AboutCropVeyra from "./pages/About.jsx";
import History from "./pages/History.jsx";

import MainLayout from "./components/layout/MainLayout";
import { useLanguage } from "./context/LanguageContext";

// ==========================================
// REUSABLE PLACEHOLDER
// ==========================================

function ModulePlaceholder({
  titleEn,
  titleBn,
  descriptionEn,
  descriptionBn,
}) {
  const { language } = useLanguage();
  const bn = language === "bn";

  return (
    <section
      style={{
        minHeight: "65vh",
        display: "grid",
        placeItems: "center",
        padding: "50px 20px",
        textAlign: "center",
        background: "#f7f8f3",
      }}
    >
      <div style={{ maxWidth: "560px" }}>
        <div
          style={{
            width: "70px",
            height: "70px",
            margin: "0 auto 22px",
            borderRadius: "22px",
            display: "grid",
            placeItems: "center",
            background: "#eaf2e8",
            fontSize: "32px",
          }}
        >
          <img
            src="/favicon.svg"
            alt="CropVeyra AI"
            style={{ width: "42px", height: "42px" }}
          />
        </div>

        <h1
          style={{
            color: "#153d2e",
            fontSize: "32px",
            fontWeight: 800,
            marginBottom: "12px",
          }}
        >
          {bn ? titleBn : titleEn}
        </h1>

        <p
          style={{
            color: "#69766e",
            lineHeight: 1.8,
            fontSize: "15px",
            marginBottom: "28px",
          }}
        >
          {bn ? descriptionBn : descriptionEn}
        </p>
      </div>
    </section>
  );
}

// ==========================================
// SHARED LAYOUT
// ==========================================

function LayoutPage({ children }) {
  return (
    <MainLayout>
      {children}
    </MainLayout>
  );
}

// ==========================================
// APPLICATION ROUTES
// ==========================================

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<HomePage />}
        />

        {/* DISEASE DETECTION */}
        <Route
          path="/detect"
          element={
            <LayoutPage>
              <DiseaseDetection />
            </LayoutPage>
          }
        />

        {/* RESULTS */}
        <Route
          path="/results"
          element={
            <LayoutPage>
              <ModulePlaceholder
                titleEn="Detection Results"
                titleBn="রোগ শনাক্তকরণের ফলাফল"
                descriptionEn="Your plant analysis results will appear here."
                descriptionBn="আপনার গাছের বিশ্লেষণের ফলাফল এখানে দেখা যাবে।"
              />
            </LayoutPage>
          }
        />

        {/* AI ASSISTANT */}
        <Route
          path="/assistant"
          element={
            <LayoutPage>
              <AIAssistant />
            </LayoutPage>
          }
        />

        {/* HISTORY */}
        <Route
          path="/history"
          element={
            <LayoutPage>
              <History />
            </LayoutPage>
          }
        />

        {/* ABOUT */}
        <Route
          path="/about"
          element={
            <LayoutPage>
              <AboutCropVeyra />
            </LayoutPage>
          }
        />

        {/* PROFILE */}
        <Route
          path="/profile"
          element={
            <LayoutPage>
              <ModulePlaceholder
                titleEn="My Profile"
                titleBn="আমার প্রোফাইল"
                descriptionEn="Your account information and settings."
                descriptionBn="আপনার অ্যাকাউন্টের তথ্য ও সেটিংস এখানে থাকবে।"
              />
            </LayoutPage>
          }
        />

        {/* NOT FOUND */}
        <Route
          path="*"
          element={
            <LayoutPage>
              <ModulePlaceholder
                titleEn="Page Not Found"
                titleBn="পেজটি পাওয়া যায়নি"
                descriptionEn="The requested page does not exist."
                descriptionBn="আপনি যে পেজটি খুঁজছেন সেটি পাওয়া যায়নি।"
              />
            </LayoutPage>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}
