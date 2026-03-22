import type { Language } from "./Navigation";
import { getTranslation } from "../translations";

export default function HowItWorks({ language }: { language: Language }) {
  const t = getTranslation(language, "festival").howItWorks;

  return (
    <div className="bg-black py-[120px]">
      <div className="max-w-[1200px] mx-auto px-[24px]">
        <div className="mb-[64px]">
          <h2 className="font-['SF_Pro_Text:Medium',sans-serif] text-[48px] leading-[52px] tracking-[-0.8px] text-white mb-[16px]">
            {t.title}
          </h2>
          <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[18px] leading-[26px] tracking-[-0.312px] text-[rgba(255,255,255,0.7)]">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[16px]">
          {t.steps.map((step, i) => (
            <div
              key={i}
              className="relative border border-[rgba(255,255,255,0.1)] rounded-[6px] px-[24px] py-[32px] overflow-hidden"
              style={{
                backgroundImage: "linear-gradient(165.244deg, rgb(37, 37, 37) 0%, rgb(24, 24, 24) 50%, rgb(15, 15, 15) 100%)"
              }}
            >
              {/* Subtle left accent border */}
              <div 
                className="absolute left-0 top-0 bottom-0 w-[2px]"
                style={{
                  background: "linear-gradient(180deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.1) 100%)"
                }}
              />
              
              <div className="relative">
                <div className="font-['SF_Pro_Text:Medium',sans-serif] text-[32px] leading-[40px] text-[rgba(255,255,255,0.5)] mb-[20px]">
                  {step.number}
                </div>
                <h3 className="font-['SF_Pro_Text:Medium',sans-serif] text-[20px] leading-[28px] text-white mb-[12px]">
                  {step.title}
                </h3>
                <p className="font-['SF_Pro_Text:Regular',sans-serif] text-[16px] leading-[24px] text-[rgba(255,255,255,0.6)]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}