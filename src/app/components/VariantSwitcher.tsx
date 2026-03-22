import type { Language } from "./Navigation";
import { variantLabels } from "../translations";

interface VariantSwitcherProps {
  variant: "festival" | "institution";
  onVariantChange: (variant: "festival" | "institution") => void;
  language: Language;
}

export default function VariantSwitcher({ variant, onVariantChange, language }: VariantSwitcherProps) {
  const labels = variantLabels[language];

  return (
    <div>
      <div 
        className="border border-[rgba(255,255,255,0.1)] rounded-[16777200px] p-[4px] flex gap-[4px]"
        style={{
          backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
        }}
      >
        <button
          onClick={() => onVariantChange("festival")}
          className={`px-[20px] py-[10px] rounded-[16777200px] transition-all ${
            variant === "festival" 
              ? "bg-white text-black" 
              : "text-white hover:bg-[#2a2a2a]"
          }`}
        >
          <span className="font-['SF_Pro_Text:Medium',sans-serif] text-[14px] leading-[20px] whitespace-nowrap">
            {labels.festival}
          </span>
        </button>
        <button
          onClick={() => onVariantChange("institution")}
          className={`px-[20px] py-[10px] rounded-[16777200px] transition-all ${
            variant === "institution" 
              ? "bg-white text-black" 
              : "text-white hover:bg-[#2a2a2a]"
          }`}
        >
          <span className="font-['SF_Pro_Text:Medium',sans-serif] text-[14px] leading-[20px] whitespace-nowrap">
            {labels.institution}
          </span>
        </button>
      </div>
    </div>
  );
}