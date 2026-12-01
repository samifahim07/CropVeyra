
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Layout.css";

export default function MainLayout({ children }) {
  return (
    <div className="cv-app-layout">
      <Navbar />

      <main className="cv-main-content">
        {children}
      </main>

      <Footer />
    </div>
  );
}
