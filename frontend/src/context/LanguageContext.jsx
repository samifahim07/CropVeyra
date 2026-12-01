
import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem("cropveyra-language") === "bn"
        ? "bn"
        : "en";
    } catch {
      return "en";
    }
  });

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === "en" ? "bn" : "en";

      try {
        localStorage.setItem("cropveyra-language", next);
      } catch {
        // Continue without persistent storage.
      }

      return next;
    });
  };

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      isBangla: language === "bn",
    }),
    [language]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error(
      "useLanguage must be used inside LanguageProvider"
    );
  }

  return context;
}
