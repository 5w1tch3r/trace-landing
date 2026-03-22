import imgTraceLogo from "figma:asset/0527cb17684f96957bc18b9703abd201ca3939c9.png";
import Navigation, { type Language } from "./Navigation";
import VariantSwitcher from "./VariantSwitcher";
import type { Variant } from "../App";

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  variant: Variant;
  onVariantChange: (variant: Variant) => void;
}

export default function Header({ language, onLanguageChange, variant, onVariantChange }: HeaderProps) {
  return (
    <div className="fixed top-[24px] left-0 right-0 z-50 flex items-center justify-between px-[24px]">
      {/* Left side: Logo + Variant Switcher */}
      <div className="flex items-center gap-[32px]">
        <div className="w-[80px] h-[80px]">
          <img src={imgTraceLogo} alt="TRACE" className="w-full h-full" />
        </div>
        <VariantSwitcher variant={variant} onVariantChange={onVariantChange} language={language} />
      </div>

      {/* Center: Navigation */}
      <div className="absolute left-1/2 -translate-x-1/2">
        <Navigation language={language} onLanguageChange={onLanguageChange} />
      </div>

      {/* Right side: CTA Button */}
      <a
        href="#"
        className="bg-white h-[64px] px-[48px] rounded-[64px] flex items-center justify-center"
      >
        <span className="font-['SF_Pro_Text:Medium',sans-serif] text-[16px] leading-[24px] text-black whitespace-nowrap">
          Log in or sign up
        </span>
      </a>
    </div>
  );
}