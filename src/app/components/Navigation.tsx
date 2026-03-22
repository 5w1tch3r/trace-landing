import { ChevronDown } from "lucide-react";
import { useState } from "react";

export type Language = "en" | "de";

interface NavigationProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

const languageLabels = {
  en: "English",
  de: "Deutsch"
};

const navigationLinks = {
  en: [
    { label: "Challenge", id: "challenge" },
    { label: "Solution", id: "solution" },
    { label: "Features", id: "features" },
    { label: "How it works", id: "how-it-works" },
    { label: "Questions", id: "questions" }
  ],
  de: [
    { label: "Herausforderung", id: "challenge" },
    { label: "Lösung", id: "solution" },
    { label: "Funktionen", id: "features" },
    { label: "Wie es funktioniert", id: "how-it-works" },
    { label: "Fragen", id: "questions" }
  ]
};

export default function Navigation({ language, onLanguageChange }: NavigationProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const links = navigationLinks[language];

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      <div 
        className="border border-[rgba(255,255,255,0.1)] rounded-[16777200px] px-[8px] py-[8px] flex items-center gap-[8px]"
        style={{
          backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
        }}
      >
        {/* Navigation Links */}
        <div className="flex items-center gap-[4px]">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleScrollToSection(link.id)}
              className="px-[16px] py-[8px] rounded-[16777200px] text-white hover:bg-[#2a2a2a] transition-colors"
            >
              <span className="font-['SF_Pro_Text:Medium',sans-serif] text-[14px] leading-[20px] whitespace-nowrap">
                {link.label}
              </span>
            </button>
          ))}
        </div>

        {/* Divider */}
        <div className="w-[1px] h-[24px] bg-[rgba(255,255,255,0.1)]" />

        {/* Language Switcher */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="px-[16px] py-[8px] rounded-[16777200px] text-white hover:bg-[#2a2a2a] transition-colors flex items-center gap-[8px]"
          >
            <span className="font-['SF_Pro_Text:Medium',sans-serif] text-[14px] leading-[20px] whitespace-nowrap">
              {languageLabels[language]}
            </span>
            <ChevronDown
              className={`w-[16px] h-[16px] text-white transition-transform ${
                isDropdownOpen ? "rotate-180" : ""
              }`}
              strokeWidth={1.5}
            />
          </button>

          {isDropdownOpen && (
            <div 
              className="absolute top-[calc(100%+8px)] right-0 border border-[rgba(255,255,255,0.1)] rounded-[8px] overflow-hidden min-w-[140px]"
              style={{
                backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
              }}
            >
              {(Object.keys(languageLabels) as Language[]).map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    onLanguageChange(lang);
                    setIsDropdownOpen(false);
                  }}
                  className={`w-full px-[16px] py-[12px] text-left hover:bg-[#2a2a2a] transition-colors ${
                    language === lang ? "bg-[#222222]" : ""
                  }`}
                >
                  <span className="font-['SF_Pro_Text:Regular',sans-serif] text-[14px] leading-[20px] text-white">
                    {languageLabels[lang]}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}